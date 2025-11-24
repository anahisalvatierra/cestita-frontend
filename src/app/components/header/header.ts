// src/app/components/header/header.ts
import { Component, signal, inject } from '@angular/core';
import { CartSummary } from '../cart-summary/cart-summary'; 
import { RouterLink, Router } from '@angular/router'; // ✅ Añade Router
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
  imports: [RouterLink,CartSummary],
  standalone: true
})
export class HeaderComponent {
  private authService = inject(AuthApiService);
  private router = inject(Router); // ✅ Inyecta Router

  isMenuOpen = signal(false);
  isUserMenuOpen = signal(false);
  isLoggedIn = false;
  userName = '';
  userRole = '';
  userRoleLabel = '';

  constructor() {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        this.isLoggedIn = true;
        this.userName = user.name || 'Usuario';
        this.userRole = user.role || 'buyer';
        this.userRoleLabel = this.getRoleLabel(this.userRole);
      } catch (e) {
        console.warn('Usuario en localStorage tiene formato inválido');
        this.clearUserData();
      }
    }
  }

  // ✅ Nuevo método: maneja el clic en el ícono de usuario
  handleAuthClick(): void {
    if (this.isLoggedIn) {
      this.toggleUserMenu(); // muestra menú si está logueado
    } else {
      this.router.navigate(['/login-sesion']); // redirige al login limpio
    }
  }

  toggleMenu() {
    this.isMenuOpen.update(open => !open);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  toggleUserMenu() {
    this.isUserMenuOpen.update(open => !open);
  }

  closeUserMenu() {
    this.isUserMenuOpen.set(false);
  }

  logout() {
    this.authService.logout();
    this.clearUserData();
  }

  private clearUserData() {
    this.isLoggedIn = false;
    this.userName = '';
    this.userRole = '';
    this.userRoleLabel = '';
  }

  getRoleLabel(role: string): string {
    switch (role) {
      case 'admin': return 'Administrador';
      case 'buyer': return 'Comprador';
      case 'vendor': return 'Productor';
      default: return 'Usuario';
    }
  }
}