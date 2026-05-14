import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateContactDto {
  @ApiProperty()
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  name!: string;

  @ApiProperty()
  @IsEmail()
  email!: string;

  @ApiProperty({ example: '+998901234567' })
  @Matches(/^\+998\d{9}$/, { message: 'Phone must match +998XXXXXXXXX' })
  phone!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(120)
  company?: string;

  @ApiProperty({
    enum: ['web', 'mobile', 'erp', 'restaurant', 'shop', 'school', 'other'],
  })
  @IsEnum(['web', 'mobile', 'erp', 'restaurant', 'shop', 'school', 'other'])
  projectType!: string;

  @ApiProperty({ enum: ['<1k', '1k-5k', '5k-10k', '10k+', 'unknown'] })
  @IsEnum(['<1k', '1k-5k', '5k-10k', '10k+', 'unknown'])
  budget!: string;

  @ApiProperty()
  @IsString()
  @MinLength(20)
  @MaxLength(4000)
  message!: string;

  @ApiProperty()
  @IsBoolean()
  consent!: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  turnstileToken?: string;
}
