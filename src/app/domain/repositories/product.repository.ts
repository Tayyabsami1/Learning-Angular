import type { Observable } from 'rxjs';
import type { Product, ProductPage } from '@domain/entities';

export abstract class ProductRepository {
  abstract getProducts(offset: number, limit: number): Observable<ProductPage>;

  /** Emits null for a missing product. Other failures use the error channel. */
  abstract getProductById(id: Product['id']): Observable<Product | null>;
}
