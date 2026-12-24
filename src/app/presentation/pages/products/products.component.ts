import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { GetProductsUseCase } from '@application/use-cases/products';
import { ProductGridComponent } from '@presentation/components/product-grid';

@Component({
  selector: 'app-products',
  imports: [ProductGridComponent],
  template: `
    <section class="shop-container py-10">
      <p class="mb-3 text-xs font-bold uppercase tracking-widest">The debut collection</p>
      <h1>All products</h1>
      <app-product-grid [products]="products()" />
    </section>
  `
})
export class ProductsComponent {
  private readonly getProducts = inject(GetProductsUseCase);

  protected readonly products = toSignal(this.getProducts.execute(), { initialValue: [] });
}
