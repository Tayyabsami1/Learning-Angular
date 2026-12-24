import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthSession } from '@infrastructure/services';
import { REQUIRES_AUTH } from '@infrastructure/tokens';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.context.get(REQUIRES_AUTH) || request.headers.has('Authorization')) {
    return next(request);
  }

  const token = inject(AuthSession).accessToken();
  return token
    ? next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }))
    : next(request);
};
