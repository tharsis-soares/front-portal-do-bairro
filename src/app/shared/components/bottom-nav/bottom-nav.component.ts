import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.scss'],
})
export class BottomNavComponent {
  readonly tabs = [
    { icon: '🏠', label: 'Início',   path: '/',             exact: true  },
    { icon: '🔍', label: 'Praias',   path: '/beaches',      exact: false },
    { icon: '✈️', label: 'Destinos', path: '/destinations', exact: false },
    { icon: '👤', label: 'Entrar',   path: '/login',        exact: false },
  ];
}
