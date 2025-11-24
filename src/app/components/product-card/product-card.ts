// src/app/components/product-card/product-card.ts
import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Product } from '../../models/product.model';
import { AuthApiService } from '../../services/auth-api.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
  imports: [NgOptimizedImage, FormsModule],
  standalone: true
})
export class ProductCard {
  @Input() product!: Product; // ✅ Propiedad, no función → usar como `product` (sin paréntesis)

  @Output() inactivate = new EventEmitter<number>();
  @Output() save = new EventEmitter<Product>();

  protected authService = inject(AuthApiService);
  private cartService = inject(CartService);

  isEditing = signal(false);
  editForm = {
    price: 0,
    stock: 0
  };

  onAddToCart() {
    if (!this.authService.currentUser()) {
      alert('⚠️ Necesitas iniciar sesión para agregar productos al carrito.');
      return;
    }
    if (this.product.stock <= 0) { // ✅ sin paréntesis
      alert('❌ Este producto no tiene stock disponible.');
      return;
    }
    this.cartService.addToCart(this.product); // ✅ sin paréntesis
    alert(`✅ ${this.product.name} añadido al carrito.`); // ✅
  }

  startEditing() {
    const p = this.product; // ✅ sin paréntesis
    this.editForm = {
      price: p.price,
      stock: p.stock
    };
    this.isEditing.set(true);
  }

  cancelEdit() {
    this.isEditing.set(false);
  }

  saveEdit() {
    const updatedProduct = {
      ...this.product,
      price: this.editForm.price,
      stock: this.editForm.stock,
      inactive: this.editForm.stock === 0
    };
    this.save.emit(updatedProduct);
    this.isEditing.set(false);
  }

  onInactivate() {
    this.inactivate.emit(this.product.id); // ✅ sin paréntesis
  }
}