import { Routes } from '@angular/router';
import { NotFound } from './shared/components/not-found/not-found';

export const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./feature/app-home/feature.routes').then((m) => m.routes),
  },
  {
    path: 'routing',
    loadChildren: () => import('./feature/routing/feature.routes').then((m) => m.routes),
  },
  { path: 'forbidden', component: NotFound },
];
