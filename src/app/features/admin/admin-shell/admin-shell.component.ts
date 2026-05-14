import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  roles: string[];
}

const NAV: NavItem[] = [
  { label: 'Dashboard',   route: '/admin/dashboard', icon: '📊', roles: [] },
  { label: 'Usuários',    route: '/admin/users',     icon: '👥', roles: ['ROLE_SUPER_ADMIN', 'ROLE_TENANT_ADMIN'] },
  { label: 'Negócios',    route: '/admin/businesses',icon: '🏪', roles: ['ROLE_SUPER_ADMIN', 'ROLE_TENANT_ADMIN', 'ROLE_BUSINESS_OWNER'] },
  { label: 'Restaurantes',route: '/admin/restaurants',icon: '🍽️', roles: ['ROLE_RESTAURANT_MANAGER'] },
  { label: 'Analytics',   route: '/admin/analytics', icon: '📈', roles: ['ROLE_SUPER_ADMIN', 'ROLE_TENANT_ADMIN', 'ROLE_BUSINESS_OWNER'] },
  { label: 'Tenants',     route: '/admin/tenants',   icon: '🏢', roles: ['ROLE_SUPER_ADMIN'] },
];

@Component({
  selector: 'app-admin-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-shell.component.html',
  styleUrls: ['./admin-shell.component.scss'],
})
export class AdminShellComponent implements OnInit {
  user: User | null = null;
  navItems: NavItem[] = [];
  sidebarOpen = true;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe((u) => {
      this.user = u;
      this.navItems = NAV.filter(
        (item) =>
          item.roles.length === 0 ||
          item.roles.some((r) => u?.roles.includes(r))
      );
    });
  }

  primaryRole(): string {
    if (!this.user) return '';
    const priority = ['ROLE_SUPER_ADMIN', 'ROLE_TENANT_ADMIN', 'ROLE_BUSINESS_OWNER', 'ROLE_RESTAURANT_MANAGER', 'ROLE_USER'];
    for (const r of priority) {
      if (this.user.roles.includes(r)) return r.replace('ROLE_', '').replace('_', ' ');
    }
    return this.user.roles[0]?.replace('ROLE_', '') ?? '';
  }

  logout(): void {
    this.authService.logout().subscribe({
      complete: () => this.router.navigate(['/login']),
    });
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
