import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/landing-layout/landing-layout'),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/landing/home/home'),
      },
      {
        path: 'about',
        loadComponent: () => import('./pages/landing/about/about'),
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/landing/contact/contact'),
      },
    ],
  },

  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login'),
  },

  {
    path: '**',
    redirectTo: '',
  },
];
