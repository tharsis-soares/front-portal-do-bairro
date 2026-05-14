import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of, Subject } from 'rxjs';
import { tap, catchError, finalize, map } from 'rxjs/operators';
import {
  AuthResponse,
  RegisterResponse,
  MeResponse,
  RefreshResponse,
  MessageResponse,
  User,
} from '../models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly currentUser$ = new BehaviorSubject<User | null>(null);
  readonly isBootstrapping = signal(true);

  /** Emits when a session is force-revoked (refresh token reuse detected). */
  readonly sessionRevoked$ = new Subject<void>();

  constructor(private http: HttpClient) {}

  /** Call once via APP_INITIALIZER to hydrate the user from the access_token cookie. */
  bootstrap(): Observable<void> {
    return this.http
      .get<MeResponse>(`${this.apiUrl}/me`, { withCredentials: true })
      .pipe(
        tap((res) => this.currentUser$.next({ email: res.email, roles: res.roles })),
        catchError(() => {
          this.currentUser$.next(null);
          return of(null);
        }),
        finalize(() => this.isBootstrapping.set(false)),
        map(() => void 0)
      );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/login`, { email, password }, { withCredentials: true })
      .pipe(
        tap((res) =>
          this.currentUser$.next({
            id: res.userId,
            email: res.email,
            roles: [res.role],
          })
        )
      );
  }

  register(email: string, password: string): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(
      `${this.apiUrl}/register`,
      { email, password },
      { withCredentials: true }
    );
  }

  logout(): Observable<MessageResponse> {
    return this.http
      .post<MessageResponse>(`${this.apiUrl}/logout`, {}, { withCredentials: true })
      .pipe(
        catchError(() => of({ message: 'Logged out' })),
        finalize(() => this.clearSession())
      );
  }

  refresh(): Observable<RefreshResponse> {
    return this.http.post<RefreshResponse>(
      `${this.apiUrl}/refresh`,
      {},
      { withCredentials: true }
    );
  }

  forgotPassword(email: string): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(
      `${this.apiUrl}/forgot-password`,
      { email },
      { withCredentials: true }
    );
  }

  resetPassword(token: string, newPassword: string): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(
      `${this.apiUrl}/reset-password`,
      { token, newPassword },
      { withCredentials: true }
    );
  }

  verifyEmail(token: string): Observable<MessageResponse> {
    return this.http.get<MessageResponse>(`${this.apiUrl}/verify-email`, {
      params: { token },
      withCredentials: true,
    });
  }

  resendVerification(email: string): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(
      `${this.apiUrl}/resend-verification`,
      { email },
      { withCredentials: true }
    );
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser$.asObservable();
  }

  getUser(): User | null {
    return this.currentUser$.value;
  }

  isAuthenticated(): boolean {
    return this.currentUser$.value !== null;
  }

  hasRole(role: string): boolean {
    const user = this.currentUser$.value;
    if (!user) return false;
    const normalized = role.startsWith('ROLE_') ? role : `ROLE_${role}`;
    return user.roles.some((r) => r === normalized || r === role);
  }

  clearSession(): void {
    this.currentUser$.next(null);
  }

  markSessionRevoked(): void {
    this.clearSession();
    this.sessionRevoked$.next();
  }
}
