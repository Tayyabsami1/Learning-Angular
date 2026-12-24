import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, combineLatest, map, of, startWith, Subject, switchMap } from 'rxjs';

import { GetProductByIdUseCase } from '@application/use-cases/products';
import { ProductGalleryComponent } from '@presentation/components/product-gallery';
import { ProductDetailsSkeletonComponent } from '@presentation/components/skeletons';

import { AddToCartComponent } from '@presentation/components/add-to-cart';

@Component({
  selector: 'app-product-details',
  imports: [
    AddToCartComponent,
    CurrencyPipe,
    RouterLink,
    ProductGalleryComponent,
    ProductDetailsSkeletonComponent
  ],
  templateUrl: './product-details.component.html'
})
export class ProductDetailsComponent {
  readonly id = input.required<string>();
  private readonly getProduct = inject(GetProductByIdUseCase);
  protected readonly retry = new Subject<void>();

  protected readonly state = toSignal(
    combineLatest([toObservable(this.id), this.retry.pipe(startWith(undefined))]).pipe(
      switchMap(([routeId]) => {
        const id = Number(routeId);
        if (!/^[1-9]\d*$/.test(routeId) || !Number.isSafeInteger(id)) {
          return of({ status: 'missing' } as const);
        }

        return this.getProduct.execute(id).pipe(
          map((product) =>
            product ? ({ status: 'ready', product } as const) : ({ status: 'missing' } as const)
          ),
          startWith({ status: 'loading' } as const),
          catchError(() => of({ status: 'error' } as const))
        );
      })
    ),
    { initialValue: { status: 'loading' } as const }
  );
}
