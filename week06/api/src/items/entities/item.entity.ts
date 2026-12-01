import type { ItemCategory, ItemType } from '../dto/create-item.dto.js';
import type { ItemStatus } from '../dto/update-item.dto.js';

export class Item {
  id: number;
  title: string;
  type: ItemType;
  category: ItemCategory;
  location: string;
  date: string;
  status: ItemStatus;
  description: string;
  imageUrl?: string;
  createdAt: string;
}