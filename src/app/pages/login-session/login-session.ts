// src/app/pages/login-session/login-session.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-login-session',
  templateUrl: './login-session.html',
  styleUrls: ['./login-session.css'],
  imports: [FormsModule],
  standalone: true
})
export class LoginSessionPage {
  email = '';
  password = '';
  isLoading = false;

  constructor(private authService: AuthApiService) {}

  async login(): Promise<void> {
    if (!this.email || !this.password) {
      alert('Por favor ingresa email y contraseña');
      return;
    }

    this.isLoading = true;
    try {
      await this.authService.login(this.email, this.password).toPromise();
      // ✅ Redirección automática en el servicio → no hay navigate aquí
    } catch (error: any) {
      alert(error || 'Credenciales inválidas. Verifica tu email y contraseña.');
    } finally {
      this.isLoading = false;
    }
  }
}