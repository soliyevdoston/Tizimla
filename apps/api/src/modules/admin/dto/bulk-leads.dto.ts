import { IsArray, IsIn, IsOptional, IsString, ArrayMinSize } from 'class-validator';

export class BulkLeadIdsDto {
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  ids!: string[];

  @IsOptional()
  @IsIn(['NEW', 'IN_PROGRESS', 'CLOSED_WON', 'CLOSED_LOST'])
  status?: string;
}
