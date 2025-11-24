// src/app/pages/vegetables/vegetables.ts
import { Component, signal, inject, OnInit, effect } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
//import { UserLocationMap } from '../../components/user-location-map/user-location-map';
import { ProductCard } from '../../components/product-card/product-card';
import { AuthApiService } from '../../services/auth-api.service';
import { ProductService } from '../../services/product.service';
import { Product, ProductCategory } from '../../models/product.model';
import { StockUpdateService } from '../../services/stock-update.service';

@Component({
  selector: 'app-vegetables',
  templateUrl: './vegetables.html',
  styleUrls: ['./vegetables.css'],
  imports: [
    HeaderComponent,
    ProductCard,
    RouterModule
  ],
  standalone: true
})
export class VegetablesPage implements OnInit {
  private productService = inject(ProductService);
  protected authService = inject(AuthApiService);
  private router = inject(Router);
  private stockUpdateService = inject(StockUpdateService);

  categories = signal<ProductCategory[]>([]);

  ngOnInit() {
    this.loadProducts();

    // Escucha cambios de stock y recarga automáticamente
    effect(() => {
      const productId = this.stockUpdateService.onStockUpdate();
      if (productId !== null) {
        this.loadProducts();
      }
    });
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (backendProducts: Product[]) => {
        const grouped: Record<string, Product[]> = {};
        for (const item of backendProducts) {
          if (!item.name || item.price == null) continue;
          const categoryName = item.category || 'Otros';
          if (!grouped[categoryName]) grouped[categoryName] = [];
          grouped[categoryName].push({
            id: Number(item.id) || 0,
            name: item.name,
            price: Number(item.price) || 0,
            //image: item.image || null,
            category: categoryName,
            isFavorite: false,
            inactive: item.inactive === true,
            markets: Array.isArray(item.markets) ? item.markets : ['triangular'],
            stock: Number(item.stock) || 0
          });
        }
        const categories: ProductCategory[] = Object.keys(grouped).map(name => ({
          name,
          products: grouped[name]
        }));
        this.categories.set(categories);
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.loadStaticData();
      }
    });
  }

  goToAddProduct(categoryName: string) {
    this.router.navigate(['/proveedor'], {
      queryParams: { categoria: categoryName }
    });
  }

  deactivateProduct(productId: number) {
    if (confirm('¿Seguro que deseas inactivar este producto?')) {
      // Buscar el producto completo
      let currentProduct: Product | null = null;
      for (const cat of this.categories()) {
        const found = cat.products.find(p => p.id === productId);
        if (found) {
          currentProduct = found;
          break;
        }
      }

      if (!currentProduct) {
        alert('Producto no encontrado');
        return;
      }

      this.productService.deactivateProduct(productId, currentProduct).subscribe({
        next: () => {
          this.categories.update(cats =>
            cats.map(cat => ({
              ...cat,
              products: cat.products.map(p =>
                p.id === productId ? { ...p, inactive: true } : p
              )
            }))
          );
          this.stockUpdateService.notifyStockUpdate(productId);
        },
        error: (err) => console.error('Error al inactivar:', err)
      });
    }
  }

  onSaveProduct(updatedProduct: Product) {
    this.productService.updateProduct(updatedProduct).subscribe({
      next: (savedProduct) => {
        this.categories.update(cats =>
          cats.map(cat => ({
            ...cat,
            products: cat.products.map(p =>
              p.id === savedProduct.id ? savedProduct : p
            )
          }))
        );
        alert(`✅ ${savedProduct.name} actualizado correctamente.`);
      },
      error: (err) => {
        console.error('Error al actualizar producto:', err);
        alert('❌ Error al guardar los cambios. Inténtalo de nuevo.');
      }
    });
  }

  private loadStaticData() {
    this.categories.set([{
      name: 'Hojas Verdes',
      products: [{
        id: 1,
        name: 'Espinaca',
        price: 2.50,
        image: 'https://via.placeholder.com/150?text=Espinaca',
        category: 'Hojas Verdes',
        isFavorite: false,
        inactive: false,
        markets: ['triangular', 'cala-cala'],
        stock: 10
      }]
    }]);
  }
}