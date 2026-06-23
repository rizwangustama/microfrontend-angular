import { Routes } from '@angular/router';
import { mfeRoutes } from './routes';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  { path: 'products', children: mfeRoutes }
];
