import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import * as L from 'leaflet';

interface Market {
  id: number;
  name: string;
  lat: number;
  lng: number;
  description: string;
}

@Component({
  selector: 'app-user-location-map',
  template: `
    <div class="map-page">
      <h2>📍 Encuentra productores cerca de ti</h2>
      <div #map style="height: 500px; width: 100%; border: 1px solid #ddd; border-radius: 8px;"></div>
    </div>
  `,
  standalone: true,
  styles: [`
    .map-page {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
      background: #f9fbfc;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .map-page h2 {
      color: #2c3e50;
      text-align: center;
      margin-bottom: 20px;
    }

    /* Estilos para el popup */
    .leaflet-popup-content {
      padding: 16px;
      font-family: inherit;
      border-radius: 12px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.1);
      background: white;
      max-width: 280px;
      min-width: 240px;
      transition: all 0.2s ease;
    }

    .leaflet-popup-content h3 {
      margin: 0 0 8px;
      color: #27ae60;
      font-size: 18px;
      font-weight: 600;
    }

    .leaflet-popup-content p {
      margin: 8px 0;
      color: #34495e;
      font-size: 14px;
      line-height: 1.4;
    }

    /* Botón "Ver Productos" - ESTILO VERDE BONITO */
    .btn-products {
      background: #27ae60; /* Verde vibrante */
      color: white;         /* Letras blancas */
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      margin-top: 12px;
      transition: all 0.2s ease;
      display: inline-block;
      text-decoration: none;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .btn-products:hover {
      background: #219a52; /* Verde más oscuro al hacer hover */
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .btn-products:active {
      transform: translateY(0);
    }

    /* Botón de cerrar (X) en la esquina superior derecha */
    .leaflet-popup-close-button {
      position: absolute;
      top: 8px;
      right: 8px;
      background: transparent;
      border: none;
      font-size: 16px;
      color: #7f8c8d;
      cursor: pointer;
      z-index: 1000;
    }

    .leaflet-popup-close-button:hover {
      color: #e74c3c;
    }
  `]
})
export class UserLocationMapComponent implements AfterViewInit {
  @ViewChild('map', { static: true }) mapElement!: ElementRef;

  center = { lat: -17.3895, lng: -66.1547 };
  zoom = 13;

  markets: Market[] = [
    {
      id: 1,
      name: 'Mercado La Cancha',
      lat: -17.3895,
      lng: -66.1547,
      description: 'El mercado más grande y famoso de Bolivia'
    },
    {
      id: 2,
      name: 'Mercado San Antonio',
      lat: -17.3920,
      lng: -66.1580,
      description: 'Orgánicos, artesanías y comida típica'
    },
    {
      id: 3,
      name: 'Mercado Cala Cala',
      lat: -17.3860,
      lng: -66.1510,
      description: 'Frutas, verduras y especias locales'
    }
  ];

  ngAfterViewInit() {
  const map = L.map(this.mapElement.nativeElement).setView(
    [this.center.lat, this.center.lng],
    this.zoom
  );

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  // Función global temporal para redirigir
  (window as any).goToProductsPage = () => {
    window.location.href = '/productos';
  };

  this.markets.forEach(market => {
    const marker = L.marker([market.lat, market.lng]).addTo(map);

    // Estilos inyectados directamente en el popup
    const popupContent = `
      <div style="
        padding: 16px;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        border-radius: 12px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.1);
        background: white;
        max-width: 280px;
        min-width: 240px;
        position: relative;
      ">
        <!-- Botón de cerrar -->
        <button style="
          position: absolute;
          top: 8px;
          right: 8px;
          background: transparent;
          border: none;
          font-size: 16px;
          color: #7f8c8d;
          cursor: pointer;
          z-index: 1000;
        " onclick="this.closest('.leaflet-popup').remove()">×</button>

        <!-- Título -->
        <h3 style="
          margin: 0 0 8px;
          color: #27ae60;
          font-size: 18px;
          font-weight: 600;
        ">${market.name}</h3>

        <!-- Descripción -->
        <p style="
          margin: 8px 0;
          color: #34495e;
          font-size: 14px;
          line-height: 1.4;
        ">${market.description}</p>

        <!-- Botón "Ver Productos" - ESTILO VERDE BONITO -->
        <button style="
          background: #27ae60;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          margin-top: 12px;
          transition: all 0.2s ease;
          display: inline-block;
          text-decoration: none;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        "
        onmouseover="this.style.background='#219a52'; this.style.transform='translateY(-1px)'; this.style.boxShadow='0 4px 8px rgba(0,0,0,0.15)'"
        onmouseout="this.style.background='#27ae60'; this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 4px rgba(0,0,0,0.1)'"
        onclick="window.goToProductsPage()">
          Ver Productos
        </button>
      </div>
    `;

    marker.bindPopup(popupContent, {
      closeButton: false,
      autoClose: false,
      closeOnClick: false
    });

    marker.on('mouseover', () => marker.openPopup());
  });
}
}