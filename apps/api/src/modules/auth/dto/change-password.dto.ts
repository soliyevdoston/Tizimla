import { IsString, MinLength } from 'class-validator';

export class ChangePasswordDto {
  @IsString()
  currentPassword!: string;

  @IsString()
  @MinLength(8, { message: "Yangi parol kamida 8 ta belgi bo'lishi kerak" })
  newPassword!: string;
}
