import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/hub/hub.component').then((m) => m.HubComponent),
  },
  {
    path: 'c/:category',
    loadComponent: () =>
      import('./pages/hub/hub.component').then((m) => m.HubComponent),
  },
  {
    path: 'links',
    loadComponent: () =>
      import('./pages/links/links.component').then((m) => m.LinksComponent),
  },
  {
    path: 'uploads',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./pages/uploads/uploads.component').then((m) => m.UploadsComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
