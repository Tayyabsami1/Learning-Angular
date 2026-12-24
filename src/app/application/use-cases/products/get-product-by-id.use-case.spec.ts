import { firstValueFrom, of } from 'rxjs';
import type { ProductRepository } from '@domain/repositories';
import { product } from '../../../testing/fixtures';
import { GetProductByIdUseCase } from './get-product-by-id.use-case';

describe('GetProductByIdUseCase', () => {
  it('looks up a product by its numeric ID', async () => {
    const repo = jasmine.createSpyObj<ProductRepository>('products', ['getProductById']);
    repo.getProductById.and.returnValue(of(product));

    expect(await firstValueFrom(new GetProductByIdUseCase(repo).execute(7))).toEqual(product);
    expect(repo.getProductById).toHaveBeenCalledWith(7);
  });
});
