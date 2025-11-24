// src/app/pages/orders/orders.ts
import { Component, signal } from '@angular/core';
import { HeaderComponent } from '../../components/header/header'; // ✅

interface Order {
  id: string;
  date: string;
  status: 'Entregado' | 'En camino' | 'Preparando';
  total: number;
  items: number;
  market: 'Mercado Triangular' | 'Mercado Cala Cala' | 'Mercado La Pampa';
}

@Component({
  selector: 'app-orders',
  templateUrl: './orders.html',
  styleUrls: ['./orders.css'],
  imports: [HeaderComponent], // ✅
})
export class OrdersPage {
  orders = signal<Order[]>([
    {
      id: 'ORD-001',
      date: '2025-11-01',
      status: 'Entregado',
      total: 24.50,
      items: 5,
      market: 'Mercado Triangular'
    },
    {
      id: 'ORD-002',
      date: '2025-11-05',
      status: 'En camino',
      total: 18.30,
      items: 3,
      market: 'Mercado Cala Cala'
    },
    {
      id: 'ORD-003',
      date: '2025-11-10',
      status: 'Preparando',
      total: 32.00,
      items: 7,
      market: 'Mercado La Pampa'
    },
    {
      id: 'ORD-004',
      date: '2025-10-28',
      status: 'Entregado',
      total: 15.75,
      items: 4,
      market: 'Mercado Triangular'
    }
  ]);

  getStatusClass(status: Order['status']): string {
    return status === 'Entregado' ? 'status-delivered' :
           status === 'En camino' ? 'status-ontway' : 'status-preparing';
  }
}