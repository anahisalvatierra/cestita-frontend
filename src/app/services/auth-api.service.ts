// src/app/services/auth-api.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { signal, computed } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'buyer' | 'vendor';
  token?: string; // ✅ Opcional, por si lo añades
}

// ✅ Añadimos token al tipo de respuesta
interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private _currentUser = signal<User | null>(null);

  currentUser = computed(() => this._currentUser());

  login(email: string, password: string): Observable<User> {
    return this.http.post<AuthResponse>('/api/auth/login', { email, password }).pipe(
      map(response => {
        const { user, token } = response;
        // ✅ Guardamos el token junto con el usuario
        const userWithToken = { ...user, token };
        this._currentUser.set(userWithToken);
        localStorage.setItem('user', JSON.stringify(userWithToken));

        if (user.role === 'vendor') {
          this.router.navigate(['/proveedor']);
        } else {
          this.router.navigate(['/productos']);
        }

        return user;
      }),
      catchError(this.handleError)
    );
  }

  register(name: string, email: string, password: string, role: 'admin' | 'buyer' | 'vendor'): Observable<User> {
    return this.http.post<AuthResponse>('/api/auth/register', { name, email, password, role }).pipe(
      map(response => {
        const { user, token } = response;
        const userWithToken = { ...user, token };
        this._currentUser.set(userWithToken);
        localStorage.setItem('user', JSON.stringify(userWithToken));

        if (user.role === 'vendor') {
          this.router.navigate(['/proveedor']);
        } else {
          this.router.navigate(['/productos']);
        }

        return user;
      }),
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Error desconocido';
    if (error.error?.error) {
      errorMessage = error.error.error;
    } else if (error.message) {
      errorMessage = error.message;
    }
    return throwError(() => errorMessage);
  }

  logout() {
    this._currentUser.set(null);
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  // ✅ MÉTODO QUE FALTABA: verifica si hay usuario guardado
  isAuthenticated(): boolean {
    const user = localStorage.getItem('user');
    if (!user) return false;

    try {
      const parsed = JSON.parse(user);
      return !!parsed && !!parsed.token && !!parsed.email;
    } catch (e) {
      return false;
    }
  }
}