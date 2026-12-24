import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { type ApplicationConfig, inject, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { GetProductByIdUseCase, GetProductsUseCase } from '@application/use-cases/products';
import { ManageCartUseCase } from '@application/use-cases/cart';
import { PlaceOrderUseCase } from '@application/use-cases/checkout';
import { AuthenticateUseCase } from '@application/use-cases/auth';
import {
  AuthRepository,
  CartRepository,
  OrderRepository,
  ProductRepository
} from '@domain/repositories';
import {
  authInterceptor,
  errorInterceptor,
  loadingInterceptor,
  loggingInterceptor
} from '@infrastructure/interceptors';
import {
  LocalAuthRepository,
  LocalCartRepository,
  MockOrderRepository,
  ProductApiRepository
} from '@infrastructure/repositories';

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
    { provide: AuthRepository, useClass: LocalAuthRepository },
    {
      provide: AuthenticateUseCase,
      useFactory: () => new AuthenticateUseCase(inject(AuthRepository))
    },
    { provide: CartRepository, useClass: LocalCartRepository },
    { provide: OrderRepository, useClass: MockOrderRepository },
    {
      provide: PlaceOrderUseCase,
      useFactory: () => new PlaceOrderUseCase(inject(OrderRepository))
    },
    {
      provide: ManageCartUseCase,
      useFactory: () => new ManageCartUseCase(inject(CartRepository))
    },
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
