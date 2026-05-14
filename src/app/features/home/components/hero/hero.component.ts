import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslocoService, TranslocoModule } from '@jsverse/transloco';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, TranslocoModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
})
export class HeroComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly transloco  = inject(TranslocoService);

  /** Reactive SafeHtml title — updates automatically on language change */
  readonly safeTitle = signal<SafeHtml>(this.sanitizer.bypassSecurityTrustHtml(''));

  readonly stats = [
    { number: '248',  key: 'hero.stats.beaches' },
    { number: '1.2k', key: 'hero.stats.restaurants' },
    { number: '560+', key: 'hero.stats.activities' },
  ];

  constructor() {
    this.transloco.selectTranslate('hero.title')
      .pipe(takeUntilDestroyed())
      .subscribe(v => this.safeTitle.set(this.sanitizer.bypassSecurityTrustHtml(v)));
  }
}
