import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { HttpState } from '@infrastructure/services';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const state = inject(HttpState);
  return next(request).pipe(
    tap({
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse) {
          state.errorMessage.set(
            error.status === 0
              ? 'Could not reach the server. Check your connection.'
              : `Request failed (HTTP ${error.status}). Please try again.`
          );
        }
      }
    })
  );
};
