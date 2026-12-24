import type { Observable } from 'rxjs';
import type { Product } from '@domain/entities';
import type { ProductRepository } from '@domain/repositories';

export class GetProductsUseCase {
  constructor(private readonly repository: ProductRepository) {}

  execute(): Observable<readonly Product[]> {
    return this.repository.getProducts();
  }
}
