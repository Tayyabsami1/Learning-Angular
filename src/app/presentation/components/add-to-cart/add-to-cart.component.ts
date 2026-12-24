import { Component, computed, inject, input } from '@angular/core';
import type { Product } from '@domain/entities';
import { CartService } from '@presentation/services';

@Component({
  selector: 'app-add-to-cart',
  templateUrl: './add-to-cart.component.html'
})
export class AddToCartComponent {
  readonly product = input.required<Product>();
  protected readonly cart = inject(CartService);
  protected readonly quantity = computed(() => this.cart.quantityFor(this.product().id));
}
