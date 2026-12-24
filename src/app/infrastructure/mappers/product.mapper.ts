import type { Product } from '@domain/entities';
import type { ProductDto } from '@infrastructure/dtos';

export function toProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    name: dto.title,
    description: dto.description,
    priceInCents: Math.round(dto.price * 100),
    stock: dto.stock,
    thumbnailUrl: dto.thumbnail,
    imageUrls: [...dto.images]
  };
}
