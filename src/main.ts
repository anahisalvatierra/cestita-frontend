// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component'; // ✅ Nombre correcto
import { appConfig } from './app/app.config'; // ✅ Usa la configuración moderna

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));