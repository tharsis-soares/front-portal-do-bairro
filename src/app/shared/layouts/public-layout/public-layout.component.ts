import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { BottomNavComponent } from '../../components/bottom-nav/bottom-nav.component';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, BottomNavComponent],
  template: `
    <app-navbar />
    <main class="layout-main">
      <router-outlet />
    </main>
    <app-footer />
    <app-bottom-nav />
  `,
  styles: [`
    .layout-main {
      @media (max-width: 768px) {
        padding-bottom: 64px;
      }
    }
  `],
})
export class PublicLayoutComponent {}
