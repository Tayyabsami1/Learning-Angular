import { computed, inject, Injectable, signal } from '@angular/core';
import { ManageCartUseCase } from '@application/use-cases/cart';
import { cartTotalInCents } from '@domain/calculations';
import type { CartItem, CartProduct } from '@domain/entities';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly cart = inject(ManageCartUseCase);
  private readonly state = signal(this.cart.load());

  readonly items = this.state.asReadonly();
  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly totalInCents = computed(() => cartTotalInCents(this.items()));

  quantityFor(id: number): number {
    return this.items().find((item) => item.product.id === id)?.quantity ?? 0;
  }

  add({ id, name, priceInCents, stock, thumbnailUrl }: CartProduct): void {
    const product = { id, name, priceInCents, stock, thumbnailUrl };
    this.state.update((items) => this.cart.setQuantity(items, product, this.quantityFor(id) + 1));
  }

  decrease(item: CartItem): void {
    if (item.quantity > 1) {
      this.state.update((items) => this.cart.setQuantity(items, item.product, item.quantity - 1));
    }
  }

  remove(item: CartItem): void {
    this.state.update((items) => this.cart.setQuantity(items, item.product, 0));
  }

  clear(): void {
    this.state.set(this.cart.clear());
  }
}
