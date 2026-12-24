import type { Observable } from 'rxjs';
import type { Product } from '@domain/entities';
import type { ProductRepository } from '@domain/repositories';

export class GetProductByIdUseCase {
  constructor(private readonly repository: ProductRepository) {}

  execute(id: Product['id']): Observable<Product | null> {
    return this.repository.getProductById(id);
  }
}
