import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { GetProductsUseCase } from '@application/use-cases/products';
import { ProductGridComponent } from '@presentation/components/product-grid';

@Component({
  imports: [RouterLink, ProductGridComponent],
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  private readonly getProducts = inject(GetProductsUseCase);

  protected readonly featuredProducts = toSignal(
    this.getProducts.execute().pipe(map((products) => products.slice(0, 4))),
    { initialValue: [] }
  );
}
