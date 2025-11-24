// src/app/app.routes.ts
import { Routes } from '@angular/router';

// Páginas principales
import { PresentationPage } from './pages/presentation/presentation';
import { LoginPage } from './pages/login/login';
import { LoginSessionPage } from './pages/login-session/login-session';
import { VegetablesPage } from './pages/vegetables/vegetables';
import { OrdersPage } from './pages/orders/orders';
import { ProfilePage } from './pages/profile/profile';
import { UserLocationMapComponent } from './components/user-location-map/user-location-map';
// Nueva página: Proveedor (Dashboard de inventario)
import { VendorDashboardPage } from './pages/vendor/vendor-dashboard';

// Guards
import { vendorGuard } from './guards/vendor.guard';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Rutas públicas
  { path: '', component: PresentationPage },
  { path: 'mapa', component: UserLocationMapComponent },
  { path: 'login', component: LoginPage },
  { path: 'login-sesion', component: LoginSessionPage },
  { path: 'productos', component: VegetablesPage },
  { path: 'ordenes', component: OrdersPage },
  // ❌ Eliminamos 'envios' por ahora (no existe la página)
  { path: 'perfil', component: ProfilePage },

  // Rutas protegidas
  { 
    path: 'proveedor', 
    component: VendorDashboardPage, 
    canActivate: [vendorGuard] 
  },

  // Redirección para rutas no encontradas
  { path: '**', redirectTo: '' }
];