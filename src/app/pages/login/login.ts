// src/app/pages/login/login.ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [FormsModule],
  standalone: true
})
export class LoginPage {
  selectedRole = signal<string | null>(null);
  email = '';
  password = '';
  name = '';

  roles = [
    { id: 'admin', title: 'Administrador', description: 'Gestiona usuarios y sistema', icon: '👑' },
    { id: 'buyer', title: 'Comprador', description: 'Compra productos frescos', icon: '🛒' },
    { id: 'vendor', title: 'Productor', description: 'Vende tus verduras o lácteos', icon: '🌱' }
  ];

  constructor(
    private authService: AuthApiService,
    private router: Router
  ) {}

  selectRole(roleId: string): void {
    this.selectedRole.set(roleId);
    this.resetForm();
  }

  goBack(): void {
    this.selectedRole.set(null);
    this.resetForm();
  }

  private resetForm(): void {
    this.email = '';
    this.password = '';
    this.name = '';
  }

  private async handleAuthSuccess(): Promise<void> {
    this.router.navigate(['/login-sesion']);
  }

  // === REGISTRO ===
  async registerAsAdmin(): Promise<void> {
    if (!this.name || !this.email || !this.password) {
      alert('Por favor completa todos los campos');
      return;
    }
    try {
      await this.authService.register(this.name, this.email, this.password, 'admin').toPromise();
      alert('Cuenta de administrador creada con éxito');
      await this.handleAuthSuccess();
    } catch (error: any) {
      alert(error?.message || 'No se pudo registrar el administrador');
    }
  }

  async registerAsBuyer(): Promise<void> {
    if (!this.name || !this.email || !this.password) {
      alert('Por favor completa todos los campos');
      return;
    }
    try {
      await this.authService.register(this.name, this.email, this.password, 'buyer').toPromise();
      alert('Registro exitoso. ¡Bienvenido!');
      await this.handleAuthSuccess();
    } catch (error: any) {
      alert(error?.message || 'No se pudo registrar el comprador');
    }
  }

  async registerAsVendor(): Promise<void> {
    if (!this.name || !this.email || !this.password) {
      alert('Por favor completa todos los campos');
      return;
    }
    try {
      await this.authService.register(this.name, this.email, this.password, 'vendor').toPromise();
      alert('Registro de productor exitoso');
      await this.handleAuthSuccess();
    } catch (error: any) {
      alert(error?.message || 'No se pudo registrar el productor');
    }
  }

  // === LOGIN ===
  async loginAsAdmin(): Promise<void> {
    if (!this.email || !this.password) {
      alert('Por favor ingresa email y contraseña');
      return;
    }
    try {
      await this.authService.login(this.email, this.password).toPromise();
      await this.handleAuthSuccess();
    } catch (error: any) {
      alert(error?.message || 'Credenciales inválidas');
    }
  }

  async loginAsVendor(): Promise<void> {
    if (!this.email || !this.password) {
      alert('Por favor ingresa email y contraseña');
      return;
    }
    try {
      await this.authService.login(this.email, this.password).toPromise();
      await this.handleAuthSuccess();
    } catch (error: any) {
      alert(error?.message || 'Credenciales inválidas');
    }
  }

  async loginAsBuyer(): Promise<void> {
    if (!this.email || !this.password) {
      alert('Por favor ingresa email y contraseña');
      return;
    }
    try {
      await this.authService.login(this.email, this.password).toPromise();
      await this.handleAuthSuccess();
    } catch (error: any) {
      alert(error?.message || 'Credenciales inválidas');
    }
  }
}