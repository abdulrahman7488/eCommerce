import { inject } from '@angular/core';
import { AuthService } from './../services/auth.service';
import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const islogin = authService.islogin.getValue();
  console.log(islogin, "Guard");

  return islogin;
};
