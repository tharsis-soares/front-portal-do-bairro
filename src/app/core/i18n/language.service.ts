import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';

export const SUPPORTED_LANGS = ['pt', 'en', 'es'] as const;
export type AppLang = typeof SUPPORTED_LANGS[number];

export const LANG_LABELS: Record<AppLang, { label: string; flag: string }> = {
  pt: { label: 'PT', flag: '🇧🇷' },
  en: { label: 'EN', flag: '🇺🇸' },
  es: { label: 'ES', flag: '🇪🇸' },
};

const STORAGE_KEY = 'bs_lang';

function isSupported(v: unknown): v is AppLang {
  return SUPPORTED_LANGS.includes(v as AppLang);
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly transloco   = inject(TranslocoService);

  /**
   * Call once at app bootstrap to restore the user's preferred language.
   * SSR-safe: localStorage and navigator are only accessed in the browser.
   */
  init(): void {
    const lang = this.detectLang();
    this.transloco.setActiveLang(lang);
    this.syncDocumentLang(lang);
  }

  setLang(lang: AppLang): void {
    this.transloco.setActiveLang(lang);
    this.syncDocumentLang(lang);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(STORAGE_KEY, lang);
    }
  }

  getActiveLang(): AppLang {
    const active = this.transloco.getActiveLang();
    return isSupported(active) ? active : 'pt';
  }

  private detectLang(): AppLang {
    if (isPlatformBrowser(this.platformId)) {
      // 1. Persisted user preference
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isSupported(stored)) return stored;

      // 2. Browser locale (first two chars, e.g. "pt-BR" → "pt")
      const nav = navigator.language?.slice(0, 2).toLowerCase();
      if (isSupported(nav)) return nav;
    }

    // 3. SSR / unknown → default
    return 'pt';
  }

  private syncDocumentLang(lang: string): void {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.lang = lang;
    }
  }
}
