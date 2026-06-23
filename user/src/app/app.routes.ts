import { Routes } from '@angular/router';
import { mfeRoutes } from './routes';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'users' },
  { path: 'users', children: mfeRoutes }
];
