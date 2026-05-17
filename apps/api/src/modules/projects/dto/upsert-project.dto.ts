import {
  IsString,
  IsBoolean,
  IsOptional,
  IsInt,
  IsArray,
  IsIn,
  Min,
  Max,
} from 'class-validator';

export class UpsertProjectDto {
  @IsString() slug!: string;
  @IsString() title_uz!: string;
  @IsString() title_ru!: string;
  @IsString() title_en!: string;
  @IsString() description_uz!: string;
  @IsString() description_ru!: string;
  @IsString() description_en!: string;
  @IsString() content_uz!: string;
  @IsString() content_ru!: string;
  @IsString() content_en!: string;
  @IsString() category!: string;
  @IsString() cover!: string;
  @IsArray() @IsString({ each: true }) images!: string[];
  @IsArray() @IsString({ each: true }) techStack!: string[];
  @IsInt() @Min(2000) @Max(2100) year!: number;
  @IsOptional() @IsString() client?: string;
  @IsOptional() @IsString() duration?: string;
  @IsOptional() @IsBoolean() featured?: boolean;
  @IsOptional() @IsBoolean() published?: boolean;
  @IsOptional() @IsIn(['ACTIVE', 'COMPLETED', 'ARCHIVED']) status?: string;
  @IsOptional() @IsString() metaTitle?: string;
  @IsOptional() @IsString() metaDescription?: string;
  @IsOptional() @IsString() ogImage?: string;
}
