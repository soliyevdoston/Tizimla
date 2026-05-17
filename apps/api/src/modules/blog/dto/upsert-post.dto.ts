import { IsString, IsBoolean, IsOptional, IsInt, IsArray, Min } from 'class-validator';

export class UpsertPostDto {
  @IsString() slug!: string;
  @IsString() title_uz!: string;
  @IsString() title_ru!: string;
  @IsString() title_en!: string;
  @IsString() excerpt_uz!: string;
  @IsString() excerpt_ru!: string;
  @IsString() excerpt_en!: string;
  @IsString() content_uz!: string;
  @IsString() content_ru!: string;
  @IsString() content_en!: string;
  @IsString() cover!: string;
  @IsString() category!: string;
  @IsArray() @IsString({ each: true }) tags!: string[];
  @IsString() author!: string;
  @IsInt() @Min(1) readingTime!: number;
  @IsOptional() @IsBoolean() published?: boolean;
  @IsOptional() @IsString() metaTitle?: string;
  @IsOptional() @IsString() metaDescription?: string;
}
