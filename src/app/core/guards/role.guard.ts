import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Factory that returns a functional route guard enforcing one or more role
 * requirements **on top of** basic authentication.
 *
 * Behaviour:
 * - Unauthenticated users are redirected to `/login` (with `next` query param).
 * - Authenticated users that lack **any** of the listed roles are redirected
 *   to `/home` (soft denial — avoids a blank screen).
 * - Users with at least one matching role are granted access.
 *
 * Role matching delegates to {@link AuthService.hasRole}, which normalises
 * the `ROLE_` prefix differences between frontend constants and backend strings.
 *
 * **Usage:**
 * ```typescript
 * {
 *   path: 'admin',
 *   canActivate: [authGuard, roleGuard('TENANT_ADMIN', 'PLATFORM_ADMIN')],
 * }
 * ```
 *
 * @param roles  One or more {@link UserRole} values that grant access.
 *               Uses **OR** logic — a user needs to satisfy only one.
 * @returns      A `CanActivateFn` that can be passed to Angular's router.
 */
export const roleGuard =
  (...roles: string[]): CanActivateFn =>
  (_route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
      return router.createUrlTree(['/login'], { queryParams: { next: state.url } });
    }

    const hasAccess = roles.some(role => authService.hasRole(role));
    if (hasAccess) return true;

    // Authenticated but insufficient role — redirect silently to home
    return router.createUrlTree(['/home']);
  };
