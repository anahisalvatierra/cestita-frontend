// src/app/guards/vendor.guard.ts
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthApiService } from '../services/auth-api.service';

export const vendorGuard = () => {
  const auth = inject(AuthApiService);
  const router = inject(Router);
  const user = auth.currentUser();

  if (user?.role === 'vendor') {
    return true;
  }

  router.navigate(['/login-sesion']);
  return false;
};