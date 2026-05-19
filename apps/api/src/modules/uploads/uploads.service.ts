import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { randomUUID } from 'crypto';
import sharp from 'sharp';

type Folder = 'projects' | 'blog' | 'avatars' | 'misc';

// Papkalar bo'yicha optimallashtirish sozlamalari
const VARIANTS: Record<Folder, { width: number; quality: number }> = {
  projects: { width: 2000, quality: 82 },
  blog: { width: 1600, quality: 82 },
  avatars: { width: 400, quality: 85 },
  misc: { width: 1600, quality: 80 },
};

@Injectable()
export class UploadsService {
  private readonly logger = new Logger(UploadsService.name);
  private readonly s3: S3Client | null;
  private readonly bucket: string;
  private readonly publicUrl: string;

  constructor() {
    const accountId = process.env.R2_ACCOUNT_ID;
    const accessKeyId = process.env.R2_ACCESS_KEY_ID;
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
    this.bucket = process.env.R2_BUCKET ?? 'tizimla-cdn';
    this.publicUrl = process.env.R2_PUBLIC_URL ?? 'https://cdn.tizimla.uz';

    if (accountId && accessKeyId && secretAccessKey) {
      this.s3 = new S3Client({
        region: 'auto',
        endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
        credentials: { accessKeyId, secretAccessKey },
      });
    } else {
      this.logger.warn('R2 credentials not configured — uploads disabled');
      this.s3 = null;
    }
  }

  async uploadFile(
    file: Express.Multer.File,
    folder: Folder = 'misc',
  ): Promise<{ url: string; key: string; width?: number; height?: number; size: number }> {
    if (!this.s3) {
      throw new InternalServerErrorException('File storage is not configured');
    }

    const variant = VARIANTS[folder];
    let buffer: Buffer;
    let width: number | undefined;
    let height: number | undefined;
    let contentType = 'image/webp';

    try {
      // GIF'larni qayta o'lchamaymiz (animatsiyani buzmaslik uchun)
      if (file.mimetype === 'image/gif') {
        buffer = file.buffer;
        contentType = 'image/gif';
        const meta = await sharp(file.buffer).metadata();
        width = meta.width;
        height = meta.height;
      } else {
        const pipeline = sharp(file.buffer, { animated: false })
          .rotate() // EXIF orientation'ga moslab
          .resize({ width: variant.width, withoutEnlargement: true })
          .webp({ quality: variant.quality });
        buffer = await pipeline.toBuffer();
        const meta = await sharp(buffer).metadata();
        width = meta.width;
        height = meta.height;
      }
    } catch (err) {
      this.logger.error(`Image processing failed: ${(err as Error).message}`);
      // Optimizatsiya muvaffaqiyatsiz bo'lsa — original buffer'ni ishlatamiz
      buffer = file.buffer;
      contentType = file.mimetype;
    }

    const ext = contentType === 'image/gif' ? '.gif' : '.webp';
    const key = `${folder}/${randomUUID()}${ext}`;

    try {
      await this.s3.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: buffer,
          ContentType: contentType,
          CacheControl: 'public, max-age=31536000, immutable',
        }),
      );
    } catch (err) {
      this.logger.error(`R2 upload failed: ${(err as Error).message}`);
      throw new InternalServerErrorException('Upload failed');
    }

    this.logger.log(
      `Uploaded ${key} — ${(file.size / 1024).toFixed(1)}KB → ${(buffer.length / 1024).toFixed(1)}KB`,
    );

    return {
      url: `${this.publicUrl}/${key}`,
      key,
      width,
      height,
      size: buffer.length,
    };
  }
}
