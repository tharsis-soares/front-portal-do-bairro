import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const adminRoutes: Routes = [
  {
    path: 'admin',
    canActivate: [authGuard],
    children: [
      // Admin routes will go here
      // Example:
      // {
      //   path: 'dashboard',
      //   component: AdminDashboardComponent,
      // },
    ],
  },
];
