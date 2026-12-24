import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { pieces } from './pieces';

@Component({
  selector: 'app-product-grid',
  imports: [RouterLink],
  templateUrl: './product-grid.component.html'
})
export class ProductGridComponent {
  protected readonly pieces = pieces;
}
