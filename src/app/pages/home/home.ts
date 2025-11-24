// src/app/pages/home/home.ts
import { Component, signal } from '@angular/core';
import { HeaderComponent } from '../../components/header/header';
import { VegetableCategoryComponent } from '../../components/vegetable-category/vegetable-category';
//import { UserLocationMap } from '../../components/user-location-map/user-location-map';
import { Product, ProductCategory } from '../../models/product.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [HeaderComponent, VegetableCategoryComponent]
})
export class HomeComponent {
  favoriteVegetables = signal<Product[]>([
    {
      id: 1,
      name: 'Espinaca Orgánica',
      category: 'Hojas',
      price: 3.50,
      image: 'https://via.placeholder.com/150?text=Espinaca',
      isFavorite: true,
      markets: ['triangular', 'cala-cala'],
      stock: 10
    },
    {
      id: 2,
      name: 'Zanahoria Fresca',
      category: 'Raíces',
      price: 2.00,
      image: 'https://via.placeholder.com/150?text=Zanahoria',
      isFavorite: true,
      markets: ['la-pampa', 'triangular'],
      stock: 10
    },
    {
      id: 3,
      name: 'Brócoli Premium',
      category: 'Flores',
      price: 4.00,
      image: 'https://via.placeholder.com/150?text=Brócoli',
      isFavorite: true,
      markets: ['cala-cala', 'la-pampa'],
      stock: 10
    },
    {
      id: 4,
      name: 'Pimiento Verde',
      category: 'Frutos',
      price: 2.80,
      image: 'https://via.placeholder.com/150?text=Pimiento',
      isFavorite: true,
      markets: ['triangular'],
      stock: 10
    }
  ]);

  categories = signal<ProductCategory[]>([
    {
      name: 'Hojas Verdes',
      products: [
        { id: 1, name: 'Espinaca', price: 2.50, image: 'https://via.placeholder.com/150?text=Espinaca', category: 'Hojas', isFavorite: false, markets: ['triangular', 'cala-cala'], stock: 10 },
        { id: 2, name: 'Lechuga Romana', price: 1.80, image: 'https://via.placeholder.com/150?text=Lechuga', category: 'Hojas', isFavorite: false, markets: ['la-pampa'], stock: 10 },
        { id: 3, name: 'Rúcula', price: 2.20, image: 'https://via.placeholder.com/150?text=Rúcula', category: 'Hojas', isFavorite: false, markets: ['triangular'], stock: 10 },
        { id: 4, name: 'Acelga', price: 2.00, image: 'https://via.placeholder.com/150?text=Acelga', category: 'Hojas', isFavorite: false, markets: ['cala-cala', 'la-pampa'], stock: 10 }
      ]
    },
    {
      name: 'Raíces',
      products: [
        { id: 5, name: 'Zanahoria', price: 1.60, image: 'https://via.placeholder.com/150?text=Zanahoria', category: 'Raíces', isFavorite: false, markets: ['la-pampa', 'triangular'], stock: 10 },
        { id: 6, name: 'Remolacha', price: 2.10, image: 'https://via.placeholder.com/150?text=Remolacha', category: 'Raíces', isFavorite: false, markets: ['cala-cala'], stock: 10 },
        { id: 7, name: 'Nabos', price: 1.90, image: 'https://via.placeholder.com/150?text=Nabos', category: 'Raíces', isFavorite: false, markets: ['triangular'], stock: 10 },
        { id: 8, name: 'Jengibre', price: 3.50, image: 'https://via.placeholder.com/150?text=Jengibre', category: 'Raíces', isFavorite: false, markets: ['cala-cala', 'la-pampa'], stock: 10 }
      ]
    },
    {
      name: 'Flores Comestibles',
      products: [
        { id: 9, name: 'Brócoli', price: 3.20, image: 'https://via.placeholder.com/150?text=Brócoli', category: 'Flores', isFavorite: false, markets: ['cala-cala', 'la-pampa'], stock: 10 },
        { id: 10, name: 'Coliflor', price: 2.80, image: 'https://via.placeholder.com/150?text=Coliflor', category: 'Flores', isFavorite: false, markets: ['triangular'], stock: 10 },
        { id: 11, name: 'Col de Bruselas', price: 4.00, image: 'https://via.placeholder.com/150?text=Bruselas', category: 'Flores', isFavorite: false, markets: ['triangular', 'cala-cala'], stock: 10 }
      ]
    },
    {
      name: 'Frutos',
      products: [
        { id: 12, name: 'Tomate', price: 2.00, image: 'https://via.placeholder.com/150?text=Tomate', category: 'Frutos', isFavorite: false, markets: ['la-pampa'], stock: 10 },
        { id: 13, name: 'Pimiento Verde', price: 2.40, image: 'https://via.placeholder.com/150?text=Pimiento', category: 'Frutos', isFavorite: false, markets: ['triangular'], stock: 10 },
        { id: 14, name: 'Berenjena', price: 2.60, image: 'https://via.placeholder.com/150?text=Berenjena', category: 'Frutos', isFavorite: false, markets: ['cala-cala', 'la-pampa'], stock: 10 },
        { id: 15, name: 'Calabacín', price: 2.30, image: 'https://via.placeholder.com/150?text=Calabacín', category: 'Frutos', isFavorite: false, markets: ['triangular', 'cala-cala'], stock: 10}
      ]
    },
    {
      name: 'Tubérculos',
      products: [
        { id: 16, name: 'Papa', price: 1.50, image: 'https://via.placeholder.com/150?text=Papa', category: 'Tubérculos', isFavorite: false, markets: ['triangular', 'la-pampa'], stock: 10 },
        { id: 17, name: 'Camote', price: 2.20, image: 'https://via.placeholder.com/150?text=Camote', category: 'Tubérculos', isFavorite: false, markets: ['cala-cala'], stock: 10 },
        { id: 18, name: 'Yuca', price: 1.90, image: 'https://via.placeholder.com/150?text=Yuca', category: 'Tubérculos', isFavorite: false, markets: ['triangular'], stock: 10 }
      ]
    },
    {
      name: 'Bulbos',
      products: [
        { id: 19, name: 'Cebolla', price: 1.40, image: 'https://via.placeholder.com/150?text=Cebolla', category: 'Bulbos', isFavorite: false, markets: ['la-pampa', 'triangular'], stock: 10 },
        { id: 20, name: 'Ajo', price: 0.80, image: 'https://via.placeholder.com/150?text=Ajo', category: 'Bulbos', isFavorite: false, markets: ['cala-cala'], stock: 10 },
        { id: 21, name: 'Puerro', price: 1.70, image: 'https://via.placeholder.com/150?text=Puerro', category: 'Bulbos', isFavorite: false, markets: ['triangular', 'la-pampa'], stock: 10 }
      ]
    },
    {
      name: 'Legumbres Frescas',
      products: [
        { id: 22, name: 'Arvejas', price: 3.00, image: 'https://via.placeholder.com/150?text=Arvejas', category: 'Legumbres', isFavorite: false, markets: ['cala-cala', 'la-pampa'], stock: 10 },
        { id: 23, name: 'Habas', price: 2.90, image: 'https://via.placeholder.com/150?text=Habas', category: 'Legumbres', isFavorite: false, markets: ['triangular'], stock: 10 },
        { id: 24, name: 'Ejotes', price: 3.20, image: 'https://via.placeholder.com/150?text=Ejotes', category: 'Legumbres', isFavorite: false, markets: ['triangular', 'cala-cala'], stock: 10 }
      ]
    }
  ]);
}