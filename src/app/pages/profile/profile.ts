// src/app/pages/profile/profile.ts
import { Component } from '@angular/core';
import { UpperCasePipe } from '@angular/common'; // ✅ Importa el pipe
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'], // ✅ Asegúrate de que el archivo exista
  imports: [UpperCasePipe], // ✅ Agrégalo aquí
  standalone: true
})
export class ProfilePage {
  user: any = null;

  constructor(private authService: AuthApiService) {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
    }
  }
}