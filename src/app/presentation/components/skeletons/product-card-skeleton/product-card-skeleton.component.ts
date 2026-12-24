import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-product-card-skeleton',
  templateUrl: './product-card-skeleton.component.html'
})
export class ProductCardSkeletonComponent {
  readonly count = input(4);

  protected readonly slots = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index)
  );
}
