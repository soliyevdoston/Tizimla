import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import type { QueryPostsDto } from './dto/query-posts.dto';
import type { UpsertPostDto } from './dto/upsert-post.dto';

type Locale = 'uz' | 'ru' | 'en';

@Injectable()
export class BlogService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: QueryPostsDto) {
    const locale: Locale = query.locale ?? 'uz';
    const page = Math.max(1, parseInt(query.page ?? '1', 10));
    const limit = Math.min(50, parseInt(query.limit ?? '12', 10));
    const skip = (page - 1) * limit;

    const where = {
      published: true,
      ...(query.category ? { category: query.category } : {}),
    };

    const [total, posts] = await Promise.all([
      this.prisma.blogPost.count({ where }),
      this.prisma.blogPost.findMany({
        where,
        orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
        skip,
        take: limit,
        select: {
          id: true,
          slug: true,
          [`title_${locale}`]: true,
          [`excerpt_${locale}`]: true,
          cover: true,
          category: true,
          tags: true,
          author: true,
          readingTime: true,
          publishedAt: true,
          createdAt: true,
        },
      }),
    ]);

    const items = posts.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: (p as Record<string, unknown>)[`title_${locale}`] as string,
      excerpt: (p as Record<string, unknown>)[`excerpt_${locale}`] as string,
      cover: p.cover,
      category: p.category,
      tags: p.tags,
      author: p.author,
      readingTime: p.readingTime,
      publishedAt: p.publishedAt ?? p.createdAt,
    }));

    return { items, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async findOne(slug: string, locale: Locale = 'uz') {
    const post = await this.prisma.blogPost.findUnique({
      where: { slug, published: true },
    });

    if (!post) throw new NotFoundException('Blog post not found');

    await this.prisma.blogPost.update({
      where: { slug },
      data: { viewCount: { increment: 1 } },
    });

    return {
      id: post.id,
      slug: post.slug,
      title: post[`title_${locale}`],
      excerpt: post[`excerpt_${locale}`],
      content: post[`content_${locale}`],
      cover: post.cover,
      category: post.category,
      tags: post.tags,
      author: post.author,
      readingTime: post.readingTime,
      publishedAt: post.publishedAt ?? post.createdAt,
      metaTitle: post.metaTitle,
      metaDescription: post.metaDescription,
    };
  }

  async create(dto: UpsertPostDto) {
    return this.prisma.blogPost.create({
      data: {
        ...dto,
        publishedAt: dto.published ? new Date() : null,
      },
    });
  }

  async update(id: string, dto: Partial<UpsertPostDto>) {
    const post = await this.prisma.blogPost.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('Blog post not found');

    const wasPublished = post.published;
    const willPublish = dto.published;

    return this.prisma.blogPost.update({
      where: { id },
      data: {
        ...dto,
        publishedAt: !wasPublished && willPublish ? new Date() : post.publishedAt,
      },
    });
  }

  async remove(id: string) {
    const post = await this.prisma.blogPost.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('Blog post not found');
    return this.prisma.blogPost.delete({ where: { id } });
  }

  async adminList() {
    return this.prisma.blogPost.findMany({
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        slug: true,
        title_uz: true,
        category: true,
        published: true,
        viewCount: true,
        publishedAt: true,
        createdAt: true,
      },
    });
  }
}
