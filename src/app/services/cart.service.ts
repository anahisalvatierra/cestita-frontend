// src/app/services/cart.service.ts
import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems = signal<CartItem[]>([]);
  cartItems$ = this.cartItems.asReadonly();

  // ✅ Añadir producto
  addToCart(product: Product) {
    const current = this.cartItems();
    const existing = current.find(item => item.product.id === product.id);

    if (existing) {
      this.cartItems.update(items =>
        items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      this.cartItems.update(items => [...items, { product, quantity: 1 }]);
    }
  }

  // ✅ Eliminar producto
  removeFromCart(productId: number) {
    this.cartItems.update(items =>
      items.filter(item => item.product.id !== productId)
    );
  }

  // ✅ Actualizar cantidad
  updateQuantity(productId: number, newQuantity: number) {
    if (newQuantity <= 0) {
      this.removeFromCart(productId);
    } else {
      this.cartItems.update(items =>
        items.map(item =>
          item.product.id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    }
  }

  // ✅ Calcular total
  getTotal(): number {
    return parseFloat(
      this.cartItems()
        .reduce((total, item) => total + item.product.price * item.quantity, 0)
        .toFixed(2)
    );
  }

  // ✅ Contar ítems
  getItemCount(): number {
    return this.cartItems().reduce((count, item) => count + item.quantity, 0);
  }

  // ✅ Vaciar carrito
  clearCart() {
    this.cartItems.set([]);
  }
}