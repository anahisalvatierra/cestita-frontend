// src/app/pages/shipments/shipments.ts
import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header';

interface Market {
  id: 'triangular' | 'cala-cala' | 'la-pampa';
  name: string;
  address: string;
  schedule: string;
  lat: number;
  lng: number;
}

@Component({
  selector: 'app-shipments',
  templateUrl: './shipments.html',
  styleUrls: ['./shipments.css'],
  imports: [HeaderComponent], // ✅
})
export class ShipmentsPage {
  markets: Market[] = [
    {
      id: 'triangular',
      name: 'Mercado Triangular',
      address: 'Av. América y Av. Villazón, Cochabamba',
      schedule: 'Lunes a Sábado • 6:00 – 18:00',
      lat: -17.3895,
      lng: -66.1568
    },
    {
      id: 'cala-cala',
      name: 'Mercado Cala Cala',
      address: 'C. Ballivián y Av. Tiahuanaco, Cochabamba',
      schedule: 'Lunes a Sábado • 7:00 – 19:00',
      lat: -17.4042,
      lng: -66.1597
    },
    {
      id: 'la-pampa',
      name: 'Mercado La Pampa',
      address: 'Av. 6 de Agosto y Av. Busch, Cochabamba',
      schedule: 'Lunes a Domingo • 6:00 – 17:00',
      lat: -17.3725,
      lng: -66.1503
    }
  ];
}