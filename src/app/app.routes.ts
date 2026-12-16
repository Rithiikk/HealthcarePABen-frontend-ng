import { Routes } from '@angular/router';

import { AdminLogin } from './components/admin-login/admin-login';
import { PasswordRecovery } from './components/password-recovery/password-recovery';
import { PasswordResetSuccess } from './components/password-reset-success/password-reset-success';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: AdminLogin },

  { path: 'password-recovery', component: PasswordRecovery },

  { path: 'password-reset-success', component: PasswordResetSuccess },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard').then((m) => m.Dashboard),
    canActivate: [authGuard],
  },

  { path: '**', redirectTo: 'login' },
];
