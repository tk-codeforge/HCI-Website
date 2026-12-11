import { IsIn } from 'class-validator';

export class UpdateBrokenLinkStatusDto {
  @IsIn(['open', 'ignored'])
  status: 'open' | 'ignored';
}
