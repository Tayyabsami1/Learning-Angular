import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { isDevMode } from '@angular/core';
import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (request, next) => {
  if (!isDevMode()) {
    return next(request);
  }

  // Avoid logging URLs, headers or bodies that may contain sensitive data.
  const started = Date.now();
  const log = (status: number) =>
    console.debug(`[HTTP] ${request.method} ${status} (${Date.now() - started} ms)`);

  return next(request).pipe(
    tap({
      next: (event) => {
        if (event instanceof HttpResponse) log(event.status);
      },
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse) log(error.status);
      }
    })
  );
};
