import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Functional route guard that protects routes requiring authentication.
 *
 * **Strategy (first match wins):**
 * 1. Checks `localStorage.accessToken` — fast synchronous path that avoids
 *    triggering a full `AuthService.bootstrap()` round-trip on deep links.
 * 2. Falls back to `AuthService.isAuthenticated()` which reads the in-memory
 *    session hydrated during app bootstrap.
 * 3. Redirects to `/login` with a `next` query param so the login page can
 *    return the user to the originally requested URL after sign-in.
 *
 * **Usage:**
 * ```typescript
 * { path: 'admin', canActivate: [authGuard], children: [...] }
 * ```
 *
 * @see {@link roleGuard} for role-level access control on top of authentication.
 */
export const authGuard: CanActivateFn = (_route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Fast path: access token present in localStorage (set by AuthService.login)
  if (localStorage.getItem('accessToken')) {
    return true;
  }

  // Hydrated session path: token absent but in-memory user exists
  if (authService.isAuthenticated()) {
    return true;
  }

  // Unauthenticated: redirect to login with return URL preserved
  return router.createUrlTree(['/login'], { queryParams: { next: state.url } });
};
