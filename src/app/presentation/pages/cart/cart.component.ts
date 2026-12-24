import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '@presentation/services';

import { ProductImageDirective } from '@presentation/directives';

@Component({
  selector: 'app-cart',
  imports: [ProductImageDirective, CurrencyPipe, RouterLink],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  protected readonly cart = inject(CartService);
}
