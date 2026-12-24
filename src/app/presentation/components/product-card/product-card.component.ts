import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Product } from '@domain/entities';

import { AddToCartComponent } from '@presentation/components/add-to-cart';

import { ProductImageDirective } from '@presentation/directives';

@Component({
  selector: 'app-product-card',
  imports: [ProductImageDirective, AddToCartComponent, CurrencyPipe, RouterLink],
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
}
