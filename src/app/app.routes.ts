import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';

import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';


export const routes: Routes = [{
    path: '',
    component: MainLayoutComponent,
    children: [{
        path: '',
        loadComponent: () =>import('./features/catalog/pages/home/home').then(c => c.Home)
      }]
  },

  {
    path: 'auth',
    component: AuthLayout,
    children: [{
        path: 'login',
        loadComponent: () => import('./features/auth/pages/login/login').then(c => c.Login)
      }]
  },

  {
    path: 'admin',
    component: AdminLayout,
    children: [{
        path: '',
        loadComponent: () => import('./features/admin/pages/dashboard/dashboard').then(c => c.Dashboard)
      }]
  },

  {
    path: '**',
    redirectTo: ''
  }
];