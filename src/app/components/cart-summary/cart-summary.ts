import { Component, inject, computed } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-summary',
  templateUrl: './cart-summary.html',
  styleUrls: ['./cart-summary.css'],
  standalone: true
})
export class CartSummary {
  private cartService = inject(CartService);

  // ✅ Señales reactivas
  total = computed(() => this.cartService.getTotal());
  itemCount = computed(() => this.cartService.getItemCount());
  cartItems$ = this.cartService.cartItems$;

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  updateQuantity(productId: number, event: any) {
    const newQuantity = parseInt(event.target.value, 10);
    this.cartService.updateQuantity(productId, newQuantity);
  }

  clearCart() {
    if (confirm('¿Vaciar carrito?')) {
      this.cartService.clearCart();
    }
  }
}