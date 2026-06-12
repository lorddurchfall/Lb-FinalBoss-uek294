import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { RoleService } from '../services/authentication/RoleService';


export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const roleService = inject(RoleService);
  if (roleService.checkRole()) {
    return true;
  }
  router.navigateByUrl('/products');
  return false;
};
