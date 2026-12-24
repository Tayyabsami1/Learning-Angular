import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { pieces } from '@presentation/components/product-grid';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.component.html'
})
export class ProductDetailsComponent {
  readonly id = input.required<string>();
  protected readonly product = computed(() => pieces.find((piece) => piece.id === this.id()));
}
