import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  // ── Public (navbar + footer) ─────────────────────────────────────────────
  {
    path: '',
    loadComponent: () =>
      import('./shared/layouts/public-layout/public-layout.component').then(
        (m) => m.PublicLayoutComponent
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home.component').then((m) => m.HomeComponent),
        data: { title: 'Home' },
      },
      {
        path: 'beaches',
        loadComponent: () =>
          import('./features/home/components/hot-beaches/hot-beaches.component').then(
            (m) => m.HotBeachesComponent
          ),
        data: { title: 'Praias' },
      },
      {
        path: 'destinations',
        loadComponent: () =>
          import('./features/home/components/destinations/destinations.component').then(
            (m) => m.DestinationsComponent
          ),
        data: { title: 'Destinos' },
      },
    ],
  },

  // ── Admin (sidebar shell) ─────────────────────────────────────────────────
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard('TENANT_ADMIN', 'PLATFORM_ADMIN')],
    loadComponent: () =>
      import('./features/admin/admin-shell/admin-shell.component').then(
        (m) => m.AdminShellComponent
      ),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/admin.component').then((m) => m.AdminComponent),
        data: { title: 'Dashboard' },
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./features/admin/user-list/user-list.component').then(
            (m) => m.UserListComponent
          ),
        data: { title: 'Usuários' },
      },
      {
        path: 'register-tenant',
        loadComponent: () =>
          import('./features/admin/register-tenant/register-tenant.component').then(
            (m) => m.RegisterTenantComponent
          ),
        data: { title: 'Cadastrar Tenant' },
      },
    ],
  },

  // ── Auth (no layout) ──────────────────────────────────────────────────────
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent),
    data: { title: 'Login' },
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register.component').then((m) => m.RegisterComponent),
    data: { title: 'Cadastro' },
  },
  {
    path: 'verify-email',
    loadComponent: () =>
      import('./features/auth/verify-email/verify-email.component').then(
        (m) => m.VerifyEmailComponent
      ),
    data: { title: 'Verificar Email' },
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./features/auth/forgot-password/forgot-password.component').then(
        (m) => m.ForgotPasswordComponent
      ),
    data: { title: 'Esqueci a Senha' },
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      import('./features/auth/reset-password/reset-password.component').then(
        (m) => m.ResetPasswordComponent
      ),
    data: { title: 'Redefinir Senha' },
  },

  { path: '**', redirectTo: '' },
];
