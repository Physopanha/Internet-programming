import {
  IsIn,
  IsISO8601,
  IsOptional,
  IsString,
  IsUrl,
  Length,
  MaxLength,
} from 'class-validator';

export const ITEM_TYPES = ['lost', 'found'] as const;
export type ItemType = (typeof ITEM_TYPES)[number];

export const ITEM_CATEGORIES = [
  'electronics',
  'books',
  'id-card',
  'personal',
  'other',
] as const;
export type ItemCategory = (typeof ITEM_CATEGORIES)[number];

export class CreateItemDto {
  @IsString()
  @Length(3, 100)
  title: string;

  @IsIn(ITEM_TYPES)
  type: ItemType;

  @IsIn(ITEM_CATEGORIES)
  category: ItemCategory;

  @IsString()
  @Length(1, 100)
  location: string;

  @IsISO8601({ strict: true })
  date: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;
}