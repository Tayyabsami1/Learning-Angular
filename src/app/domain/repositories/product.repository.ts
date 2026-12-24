import type { Observable } from 'rxjs';
import type { Product } from '@domain/entities';

export abstract class ProductRepository {
  abstract getProducts(): Observable<readonly Product[]>;

  /** Emits null for a missing product. Other failures use the error channel. */
  abstract getProductById(id: Product['id']): Observable<Product | null>;
}
