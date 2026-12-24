import { Component, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { GetProductsUseCase } from '@application/use-cases/products';
import type { Product } from '@domain/entities';
import { ProductGridComponent } from '@presentation/components/product-grid';
import { ProductCardSkeletonComponent } from '@presentation/components/skeletons';
import { InfiniteScrollDirective } from '@presentation/directives';

@Component({
  selector: 'app-product-list',
  imports: [ProductGridComponent, ProductCardSkeletonComponent, InfiniteScrollDirective],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  // A fixed limit is used for the home page preview.
  readonly limit = input<number>();

  private readonly getProducts = inject(GetProductsUseCase);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly products = signal<readonly Product[]>([]);
  protected readonly status = signal<'ready' | 'loading' | 'error' | 'done'>('ready');

  ngOnInit(): void {
    this.loadMore();
  }

  protected loadMore(): void {
    if (this.status() === 'loading' || this.status() === 'done') return;

    this.status.set('loading');
    const offset = this.products().length;
    this.getProducts
      .execute(offset, this.limit() ?? 12)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ products, total }) => {
          this.products.update((current) => [...current, ...products]);
          const done =
            this.limit() !== undefined || !products.length || this.products().length >= total;
          this.status.set(done ? 'done' : 'ready');
        },
        error: () => this.status.set('error')
      });
  }
}
