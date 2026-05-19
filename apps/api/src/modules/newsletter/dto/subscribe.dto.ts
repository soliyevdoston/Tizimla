import { IsEmail, IsIn, IsOptional, IsString } from 'class-validator';

export class SubscribeDto {
  @IsEmail({}, { message: 'Invalid email address' })
  email!: string;

  @IsOptional()
  @IsString()
  @IsIn(['uz', 'ru', 'en'])
  locale?: string;
}
