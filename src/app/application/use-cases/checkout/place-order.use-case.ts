import { throwError, type Observable } from 'rxjs';
import type { GuestOrder, OrderConfirmation } from '@domain/entities';
import type { OrderRepository } from '@domain/repositories';

export class PlaceOrderUseCase {
  constructor(private readonly orders: OrderRepository) {}

  execute(order: GuestOrder): Observable<OrderConfirmation> {
    const invalidQuantity = order.items.some(
      ({ quantity, product }) =>
        !Number.isSafeInteger(quantity) || quantity < 1 || quantity > product.stock
    );

    if (order.items.length === 0 || invalidQuantity) {
      return throwError(() => new Error('Invalid shopping bag'));
    }

    return this.orders.submit(order);
  }
}
