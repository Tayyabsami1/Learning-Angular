import type { Observable } from 'rxjs';
import type { GuestOrder, OrderConfirmation } from '@domain/entities';

export abstract class OrderRepository {
  abstract submit(order: GuestOrder): Observable<OrderConfirmation>;
}
