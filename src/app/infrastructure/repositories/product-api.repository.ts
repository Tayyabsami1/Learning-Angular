import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, of, throwError, type Observable } from 'rxjs';

import type { Product } from '@domain/entities';
import type { ProductRepository } from '@domain/repositories';
import type { ProductDto, ProductListResponseDto } from '@infrastructure/dtos';
import { toProduct } from '@infrastructure/mappers';
import { environment } from '../../../environments/environment';

@Injectable()
export class ProductApiRepository implements ProductRepository {
  private readonly http = inject(HttpClient);
  private readonly productsUrl = `${environment.apiBaseUrl}/products`;

  getProducts(): Observable<readonly Product[]> {
    return this.http
      .get<ProductListResponseDto>(this.productsUrl, {
        params: {
          limit: 0,
          select: 'id,title,description,price,stock,thumbnail,images'
        }
      })
      .pipe(map((response) => response.products.map(toProduct)));
  }

  getProductById(id: Product['id']): Observable<Product | null> {
    return this.http.get<ProductDto>(`${this.productsUrl}/${id}`).pipe(
      map(toProduct),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 404) {
          return of(null);
        }

        return throwError(() => error);
      })
    );
  }
}
