import { Injectable } from '@angular/core';
import { map, timer, type Observable } from 'rxjs';
import { cartTotalInCents } from '@domain/calculations';
import type { GuestOrder, OrderConfirmation } from '@domain/entities';
import type { OrderRepository } from '@domain/repositories';

@Injectable()
export class MockOrderRepository implements OrderRepository {
  submit({ items }: GuestOrder): Observable<OrderConfirmation> {
    // Simulate a response locally without sending or saving customer information.
    return timer(600).pipe(
      map(() => ({
        reference: `MG-${Date.now().toString(36).toUpperCase()}`,
        totalInCents: cartTotalInCents(items)
      }))
    );
  }
}
