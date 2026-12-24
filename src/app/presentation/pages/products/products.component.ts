import { Component } from '@angular/core';
import { ProductListComponent } from '@presentation/components/product-list';

@Component({
  selector: 'app-products',
  imports: [ProductListComponent],
  templateUrl: './products.component.html'
})
export class ProductsComponent {}
