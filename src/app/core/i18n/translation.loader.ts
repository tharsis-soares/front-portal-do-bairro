import { Injectable, inject } from '@angular/core';
import { HttpBackend, HttpClient } from '@angular/common/http';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

/**
 * Whitelisted language codes — never let arbitrary strings reach a URL.
 * Any unlisted code silently falls back to 'pt'.
 */
const SUPPORTED_LANGS = new Set(['pt', 'en', 'es']);

@Injectable({ providedIn: 'root' })
export class TranslationLoader implements TranslocoLoader {
  /**
   * HttpBackend bypasses all interceptors (including authInterceptor),
   * preventing the JWT token from being sent to the public translations endpoint.
   */
  private readonly http = new HttpClient(inject(HttpBackend));

  getTranslation(lang: string): Observable<Translation> {
    const safeLang = SUPPORTED_LANGS.has(lang) ? lang : 'pt';

    const backendUrl = `${environment.apiUrl}/translations/${safeLang}`;
    const staticUrl  = `/i18n/${safeLang}.json`;

    return this.http.get<Translation>(backendUrl).pipe(
      // Backend unavailable → use local static file
      catchError(() => this.http.get<Translation>(staticUrl)),
      // Static file also unavailable → empty object (renders keys as fallback)
      catchError(() => of({} as Translation))
    );
  }
}
