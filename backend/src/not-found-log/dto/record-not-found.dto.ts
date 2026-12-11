import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

export class RecordNotFoundDto {
  @IsString()
  @MaxLength(2000)
  url: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  referrer?: string;
}

export class UpdateNotFoundStatusDto {
  @IsIn(['open', 'ignored'])
  status: 'open' | 'ignored';
}
