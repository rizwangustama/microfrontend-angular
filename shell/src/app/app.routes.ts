import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'products',
    loadChildren: () => loadRemoteModule('product', './Routes').then(m => m.mfeRoutes),
  },
  {
    path: 'users',
    loadChildren: () => loadRemoteModule('user', './Routes').then(m => m.mfeRoutes),
  },
];
