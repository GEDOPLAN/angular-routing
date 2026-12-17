import { ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { RoutingHome } from './routing-home/routing-home';
import { RoutingParameter } from './routing-parameter/routing-parameter';
import { inject } from '@angular/core';
import { RoutingStore } from './routing.store';
import { hasRole } from './auth-guard-guard';
import { Role } from './app.store';
import { NotFound } from '../../shared/components/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: RoutingHome,
    providers: [RoutingStore],
    children: [
      { path: '', redirectTo: '5050', pathMatch: 'full' },
      {
        path: ':id',
        component: RoutingParameter,
        resolve: {
          preloaded: (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) =>
            inject(RoutingStore).loadData(route.params['id']),
          someData: () => 'From Resolve',
        },
        title: 'Demo 1',
      },
      {
        path: 'admin/:id',
        component: RoutingParameter,
        canActivate: [hasRole([Role.ADMIN])],
      },
      { path: '**', component: NotFound, title: '404' },
    ],
  },
];
