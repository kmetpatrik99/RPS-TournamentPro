import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { UserRole } from '../models/models';
import { AuthService } from '../services/auth.service';

/** Dostop samo za prijavljene uporabnike. */
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  return (
    auth.isLoggedIn() ||
    inject(Router).createUrlTree(['/login'], { queryParams: { redirect: state.url } })
  );
};

/** Dostop samo za neprijavljene uporabnike (prijava, registracija). */
export const guestGuard: CanActivateFn = () => {
  return !inject(AuthService).isLoggedIn() || inject(Router).createUrlTree(['/dashboard']);
};

/** Dostop samo za uporabnike z eno izmed podanih vlog. */
export function roleGuard(...roles: UserRole[]): CanActivateFn {
  return (_route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (!auth.isLoggedIn()) {
      return router.createUrlTree(['/login'], { queryParams: { redirect: state.url } });
    }
    return auth.hasRole(...roles) || router.createUrlTree(['/forbidden']);
  };
}
