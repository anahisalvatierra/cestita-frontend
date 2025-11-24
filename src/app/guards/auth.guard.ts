// src/app/guards/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthApiService } from '../services/auth-api.service'; // ✅ Nombre correcto

@Injectable({
  providedIn: 'root'
})
export class authGuard implements CanActivate {

  constructor(private authService: AuthApiService, private router: Router) {} // ✅

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const isAuthenticated = this.authService.isAuthenticated();

    if (isAuthenticated) {
      const redirectUrl = route.data?.['redirectIfAuth'] as string || '/productos';
      this.router.navigate([redirectUrl]);
      return false;
    }

    return true;
  }
}