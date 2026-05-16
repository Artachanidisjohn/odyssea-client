import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./shared/auth/auth.component').then((m) => m.AuthComponent),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./screens/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'skills',
    canActivate: [authGuard],
    loadComponent: () => import('./screens/skills/skills.component').then((m) => m.SkillsComponent),
  },
  {
    path: 'jobs',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./screens/jobMatches/jobMatches.component').then((m) => m.JobMatchesComponent),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
