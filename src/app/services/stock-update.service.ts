import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StockUpdateService {
  private stockUpdated = signal<number | null>(null);

  notifyStockUpdate(productId: number) {
    this.stockUpdated.set(productId);
  }

  onStockUpdate() {
    return this.stockUpdated.asReadonly();
  }
}