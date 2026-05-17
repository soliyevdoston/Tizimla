import { IsString, IsBoolean, IsOptional, IsInt, IsArray, Min } from 'class-validator';

export class UpsertServiceDto {
  @IsString() slug!: string;
  @IsString() icon!: string;
  @IsString() title_uz!: string;
  @IsString() title_ru!: string;
  @IsString() title_en!: string;
  @IsString() description_uz!: string;
  @IsString() description_ru!: string;
  @IsString() description_en!: string;
  @IsString() content_uz!: string;
  @IsString() content_ru!: string;
  @IsString() content_en!: string;
  @IsArray() features!: string[];
  @IsOptional() @IsInt() @Min(0) priceFrom?: number;
  @IsOptional() @IsInt() @Min(0) order?: number;
  @IsOptional() @IsBoolean() published?: boolean;
}
