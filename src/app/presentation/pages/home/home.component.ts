import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductListComponent } from '@presentation/components/product-list';

@Component({
  imports: [RouterLink, ProductListComponent],
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {}
