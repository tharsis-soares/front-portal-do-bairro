import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslocoModule, LanguageSwitcherComponent],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {
  scrolled  = signal(false);
  menuOpen  = signal(false);

  /** Translation key suffix → route pairs */
  links = [
    { key: 'navbar.links.beaches',       href: '/praias' },
    { key: 'navbar.links.restaurants',   href: '/restaurantes' },
    { key: 'navbar.links.accommodation', href: '/hospedagem' },
    { key: 'navbar.links.events',        href: '/eventos' },
    { key: 'navbar.links.activities',    href: '/atividades' },
    { key: 'navbar.links.destinations',  href: '/destinos' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 60);
  }

  toggleMenu(): void {
    this.menuOpen.set(!this.menuOpen());
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
