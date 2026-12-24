import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { defer, finalize } from 'rxjs';
import { HttpState } from '@infrastructure/services';

export const loadingInterceptor: HttpInterceptorFn = (request, next) => {
  const state = inject(HttpState);
  state.startRequest();
  return defer(() => next(request)).pipe(finalize(() => state.finishRequest()));
};
