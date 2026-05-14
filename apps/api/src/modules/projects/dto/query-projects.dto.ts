import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/dto/pagination.dto';

export class QueryProjectsDto extends PaginationDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({ enum: ['newest', 'oldest', 'popular'] })
  @IsOptional()
  @IsEnum(['newest', 'oldest', 'popular'])
  sort: 'newest' | 'oldest' | 'popular' = 'newest';

  @ApiPropertyOptional({ enum: ['uz', 'ru', 'en'], default: 'uz' })
  @IsOptional()
  @IsEnum(['uz', 'ru', 'en'])
  locale: 'uz' | 'ru' | 'en' = 'uz';
}
