import { firstValueFrom, of } from 'rxjs';
import type { ProductRepository } from '@domain/repositories';
import { product } from '../../../testing/fixtures';
import { GetProductsUseCase } from './get-products.use-case';

describe('GetProductsUseCase', () => {
  it('passes through offset, limit and product page', async () => {
    const repo = jasmine.createSpyObj<ProductRepository>('products', ['getProducts']);
    const page = { products: [product], total: 25 };
    repo.getProducts.and.returnValue(of(page));

    expect(await firstValueFrom(new GetProductsUseCase(repo).execute(24, 12))).toEqual(page);
    expect(repo.getProducts).toHaveBeenCalledWith(24, 12);
  });
});
