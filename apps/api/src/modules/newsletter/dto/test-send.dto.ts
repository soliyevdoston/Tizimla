import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class TestSendDto {
  @IsEmail()
  to!: string;

  @IsString()
  @MinLength(4)
  @MaxLength(200)
  subject!: string;

  @IsString()
  @MinLength(20)
  @MaxLength(20_000)
  body!: string;
}
