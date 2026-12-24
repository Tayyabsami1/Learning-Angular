import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthSession } from '@infrastructure/services';

export const authGuard: CanActivateFn = (_, state) =>
  inject(AuthSession).accessToken()
    ? true
    : inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
