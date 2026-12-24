import type { ProductDto } from './product.dto';

export interface ProductListResponseDto {
  readonly products: readonly ProductDto[];
  readonly total: number;
  readonly skip: number;
  readonly limit: number;
}
