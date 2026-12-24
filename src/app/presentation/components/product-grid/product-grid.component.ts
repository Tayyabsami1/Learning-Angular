import { Component, input } from '@angular/core';
import type { Product } from '@domain/entities';
import { ProductCardComponent } from '@presentation/components/product-card';

@Component({
  selector: 'app-product-grid',
  imports: [ProductCardComponent],
  templateUrl: './product-grid.component.html'
})
export class ProductGridComponent {
  readonly products = input.required<readonly Product[]>();
}
