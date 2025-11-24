// src/app/services/market.service.ts
import { Injectable, signal, type Signal } from '@angular/core';
import { MarketId } from '../models/product.model';

export interface Market {
  id: MarketId;
  name: string;
  lat: number;
  lng: number;
}

@Injectable({ providedIn: 'root' })
export class MarketService {
  private _highlighted = signal<Set<MarketId>>(new Set());
  highlightedMarkets: Signal<Set<MarketId>> = this._highlighted.asReadonly();

  highlightMarkets(ids: MarketId[]) {
    this._highlighted.set(new Set(ids));
  }

  clearHighlight() {
    this._highlighted.set(new Set());
  }

  getMarkets(): Market[] {
    return [
      { id: 'triangular', name: 'Mercado Triangular', lat: -17.3895, lng: -66.1568 },
      { id: 'cala-cala', name: 'Mercado Cala Cala', lat: -17.4042, lng: -66.1597 },
      { id: 'la-pampa', name: 'Mercado La Pampa', lat: -17.3725, lng: -66.1503 }
    ];
  }
}