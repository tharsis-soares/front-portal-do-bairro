import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { throwError, Observable } from 'rxjs';
import { catchError, switchMap, shareReplay, finalize } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TenantService } from '../services/tenant.service';
import { RefreshResponse } from '../models';

const AUTH_PATHS = [
  '/auth/login',
  '/auth/register',
  '/auth/logout',
  '/auth/refresh',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/verify-email',
  '/auth/resend-verification',
];

function isAuthEndpoint(url: string): boolean {
  return AUTH_PATHS.some((path) => url.includes(path));
}

// Module-level: shared across all requests so concurrent 401s queue on one refresh.
let refreshInFlight: Observable<RefreshResponse> | null = null;

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);
  const isBrowser = isPlatformBrowser(platformId);
  const tenantService = inject(TenantService);
  const authService = inject(AuthService);
  const router = inject(Router);

  const slug = isBrowser ? tenantService.getSlug() : null;
  const token = isBrowser ? localStorage.getItem('accessToken') : null;

  let headers: any = {};

  if (slug) {
    headers['X-Tenant-Slug'] = slug;
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const authReq = req.clone({
    withCredentials: true,
    setHeaders: headers
  });

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401 || !isBrowser || isAuthEndpoint(req.url)) {
        return throwError(() => error);
      }

      if (!refreshInFlight) {
        refreshInFlight = authService.refresh().pipe(
          shareReplay(1),
          finalize(() => {
            refreshInFlight = null;
          })
        );
      }

      return refreshInFlight.pipe(
        switchMap(() => {
          // Atualiza o token após refresh
          const newToken = localStorage.getItem('accessToken');
          const newReq = req.clone({
            withCredentials: true,
            setHeaders: {
              ...headers,
              'Authorization': newToken ? `Bearer ${newToken}` : ''
            }
          });
          return next(newReq);
        }),
        catchError((refreshErr: HttpErrorResponse) => {
          authService.clearSession();
          router.navigate(['/login']);
          return throwError(() => refreshErr);
        })
      );
    })
  );
};