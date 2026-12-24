import { firstValueFrom } from 'rxjs';
import type { OrderRepository } from '@domain/repositories';
import { order, item } from '../../../testing/fixtures';
import { PlaceOrderUseCase } from './place-order.use-case';

describe('PlaceOrderUseCase', () => {
  for (const quantity of [0, -1, 1.5, 3]) {
    it('rejects invalid quantity ' + quantity, async () => {
      const repo = jasmine.createSpyObj<OrderRepository>('orders', ['submit']);
      const result = new PlaceOrderUseCase(repo).execute({
        ...order,
        items: [{ ...item, quantity }]
      });
      await expectAsync(firstValueFrom(result)).toBeRejectedWithError('Invalid shopping bag');
      expect(repo.submit).not.toHaveBeenCalled();
    });
  }
  it('rejects empty orders', async () => {
    const repo = jasmine.createSpyObj<OrderRepository>('orders', ['submit']);
    await expectAsync(
      firstValueFrom(new PlaceOrderUseCase(repo).execute({ ...order, items: [] }))
    ).toBeRejected();
    expect(repo.submit).not.toHaveBeenCalled();
  });
});
