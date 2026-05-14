import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService, SUPPORTED_LANGS, LANG_LABELS, AppLang } from '../../../core/i18n/language.service';

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './language-switcher.component.html',
  styleUrls: ['./language-switcher.component.scss'],
})
export class LanguageSwitcherComponent {
  protected readonly langService = inject(LanguageService);
  protected readonly langs = SUPPORTED_LANGS.map(code => ({
    code,
    ...LANG_LABELS[code],
  }));

  setLang(code: AppLang): void {
    this.langService.setLang(code);
  }

  isActive(code: string): boolean {
    return this.langService.getActiveLang() === code;
  }
}
