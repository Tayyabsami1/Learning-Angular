import type { Observable } from 'rxjs';
import type { ProductPage } from '@domain/entities';
import type { ProductRepository } from '@domain/repositories';

export class GetProductsUseCase {
  constructor(private readonly repository: ProductRepository) {}

  execute(offset: number, limit: number): Observable<ProductPage> {
    return this.repository.getProducts(offset, limit);
  }
}
