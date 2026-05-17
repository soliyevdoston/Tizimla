import { IsOptional, IsString, IsIn, IsNumberString } from 'class-validator';

export class QueryPostsDto {
  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsIn(['uz', 'ru', 'en'])
  locale?: 'uz' | 'ru' | 'en';

  @IsOptional()
  @IsNumberString()
  page?: string;

  @IsOptional()
  @IsNumberString()
  limit?: string;
}
