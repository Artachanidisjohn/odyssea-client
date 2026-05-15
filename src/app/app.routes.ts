import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';
import { AuthComponent } from './shared/auth/auth.component';

export const routes: Routes = [
  {
    path: 'login',
    component:AuthComponent
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];