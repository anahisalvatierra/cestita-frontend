// src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [RouterOutlet] // ✅ Esto es obligatorio
})
export class App {} // ✅ Nombre de la clase: App (no AppComponent)