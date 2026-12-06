
import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Purchases } from './pages/purchases/purchases';
import { Claims } from './pages/claims/claims';
import { ClaimDetails } from './pages/claim-details/claim-details';
import { Notifications } from './pages/notifications/notifications';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },
  {
    path: 'purchases',
    component: Purchases,
    canActivate: [authGuard]
  },
  {
    path: 'claims',
    component: Claims,
    canActivate: [authGuard]
  },
  {
    path: 'claims/:id',
    component: ClaimDetails,
    canActivate: [authGuard]
  },
  {
    path: 'notifications',
    component: Notifications,
    canActivate: [authGuard]
  },

  { path: '**', redirectTo: '' }
];
