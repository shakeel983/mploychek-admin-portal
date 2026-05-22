import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { AdminPanel } from './pages/admin-panel/admin-panel';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
  },
  {
    path: 'admin-panel',
    component: AdminPanel,
    canActivate: [authGuard],
    data: {
      roles: ['Admin'],
    },
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
