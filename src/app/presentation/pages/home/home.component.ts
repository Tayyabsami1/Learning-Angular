import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductGridComponent } from '@presentation/components/product-grid';

@Component({
  imports: [RouterLink, ProductGridComponent],
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {}
