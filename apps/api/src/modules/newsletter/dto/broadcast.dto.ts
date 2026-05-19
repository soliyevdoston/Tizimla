import { IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class BroadcastDto {
  @IsString()
  @MinLength(4)
  @MaxLength(200)
  subject!: string;

  @IsString()
  @MinLength(20)
  @MaxLength(20_000)
  body!: string;

  @IsOptional()
  @IsIn(['uz', 'ru', 'en', 'all'])
  locale?: 'uz' | 'ru' | 'en' | 'all';
}
