import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { type ApplicationConfig, inject, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { GetProductByIdUseCase, GetProductsUseCase } from '@application/use-cases/products';
import { ProductRepository } from '@domain/repositories';
import {
  authInterceptor,
  errorInterceptor,
  loadingInterceptor,
  loggingInterceptor
} from '@infrastructure/interceptors';
import { ProductApiRepository } from '@infrastructure/repositories';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })
    ),
    provideHttpClient(
      withInterceptors([loadingInterceptor, errorInterceptor, loggingInterceptor, authInterceptor])
    ),
    { provide: ProductRepository, useClass: ProductApiRepository },
    {
      provide: GetProductsUseCase,
      useFactory: () => new GetProductsUseCase(inject(ProductRepository))
    },
    {
      provide: GetProductByIdUseCase,
      useFactory: () => new GetProductByIdUseCase(inject(ProductRepository))
    }
  ]
};
