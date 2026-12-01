import { PartialType } from '@nestjs/mapped-types';
import { IsIn, IsOptional } from 'class-validator';
import { CreateItemDto } from './create-item.dto.js';

export const ITEM_STATUSES = ['open', 'claimed', 'returned'] as const;
export type ItemStatus = (typeof ITEM_STATUSES)[number];

export class UpdateItemDto extends PartialType(CreateItemDto) {
  @IsOptional()
  @IsIn(ITEM_STATUSES)
  status?: ItemStatus;
}