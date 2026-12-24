import type { Product } from './product';

export type CartProduct = Pick<Product, 'id' | 'name' | 'priceInCents' | 'stock' | 'thumbnailUrl'>;

export interface CartItem {
  readonly product: CartProduct;
  readonly quantity: number;
}

