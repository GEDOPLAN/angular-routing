import { AppStore, Role } from './app.store';
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const hasRole =
  (roles: Role[]): CanActivateFn =>
  () => {
    const currentUserRoles = inject(AppStore).currentUser().roles;
    return (
      roles.some((role) => currentUserRoles.includes(role)) ||
      inject(Router).createUrlTree(['/forbidden'])
    );
  };
