import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common'; // 👈 Importa NgIf

@Component({
  selector: 'app-loading-screen',
  templateUrl: './loading-screen.html',
  styleUrls: ['./loading-screen.css'],
  standalone: true, // ✅ Asegúrate de que esto esté presente (por defecto en v17+)
  imports: [NgIf]   // ✅ Añade NgIf aquí
})
export class LoadingScreenComponent implements OnInit {
  isLoading = true;

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
    }, 1000);
  }
}