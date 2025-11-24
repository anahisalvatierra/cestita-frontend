// src/app/pages/presentation/presentation.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-presentation',
  templateUrl: './presentation.html',
  styleUrls: ['./presentation.css'],
  imports: [RouterLink] // ✅ Esto es obligatorio
})
export class PresentationPage {}