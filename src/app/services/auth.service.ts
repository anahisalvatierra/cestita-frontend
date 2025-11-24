// src/app/services/auth-api.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface AuthResponse {
  token: string;
  user: { id: number; name: string; email: string; role: 'admin' | 'buyer' | 'vendor' };
}

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {
  private http = inject(HttpClient);
  private router = inject(Router);
  currentUser = signal<AuthResponse['user'] | null>(null);

  constructor() {
    // ✅ Cargar usuario desde localStorage al iniciar la app
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        this.currentUser.set(user);
      } catch (e) {
        console.warn('Error al parsear usuario de localStorage');
        this.clearStorage();
      }
    }
  }

  private clearStorage(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  register(
    name: string,
    email: string,
    password: string,
    role: 'admin' | 'buyer' | 'vendor'
  ): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/register', {
      name,
      email,
      password,
      role
    }).pipe(
      map(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        this.currentUser.set(res.user);
        this.navigateToRole(res.user.role); // ✅ Redirigir después de registro
        return res;
      }),
      catchError(error => {
        console.error('Error en registro:', error);
        throw error;
      })
    );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/login', {
      email,
      password
    }).pipe(
      map(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        this.currentUser.set(res.user);
        this.navigateToRole(res.user.role); // ✅ Redirigir después de login
        return res;
      }),
      catchError(error => {
        console.error('Error en login:', error);
        throw error;
      })
    );
  }

  // ✅ Nueva función: redirige según el rol
  private navigateToRole(role: 'admin' | 'buyer' | 'vendor'): void {
    switch (role) {
      case 'admin':
        this.router.navigate(['/admin/dashboard']);
        break;
      case 'vendor':
        this.router.navigate(['/vendor/products']);
        break;
      case 'buyer':
        this.router.navigate(['/buyer/home']);
        break;
      default:
        this.router.navigate(['/']);
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }
}