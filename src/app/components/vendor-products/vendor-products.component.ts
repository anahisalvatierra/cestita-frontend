// src/app/components/vendor-products/vendor-products.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { VendorService } from '../../services/vendor.service';

@Component({
  selector: 'app-vendor-products',
  templateUrl: './vendor-products.component.html',
  styleUrls: ['./vendor-products.component.css'],
  imports: [FormsModule, RouterModule],
  standalone: true
})
export class VendorProductsComponent implements OnInit {
  products: any[] = [];
  newProduct = { name: '', price: 0, stock: 0, category: 'Hojas', business_type_id: 1 };
  loading = true;

  categories = ['Hojas', 'Raíces', 'Flores', 'Frutos', 'Tubérculos', 'Bulbos', 'Legumbres'];
  businessTypes = [
    { id: 1, name: 'Verduras' },
    { id: 2, name: 'Lácteos' }
  ];

  private vendorService = inject(VendorService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.loadProducts();
    this.route.queryParams.subscribe(params => {
      const categoria = params['categoria'];
      if (categoria && this.categories.includes(categoria)) {
        this.newProduct.category = categoria;
      }
    });
  }

  

  loadProducts(): void {
    this.loading = true;
    this.vendorService.getProducts().subscribe({
      next: (data) => {
        this.products = data.map(p => ({
          ...p,
          inactive: !p.is_active
        }));
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error al cargar productos:', err);
        alert('Error al cargar productos. Revisa la consola.');
        this.loading = false;
      }
    });
  }

  addProduct(): void {
    if (!this.newProduct.name.trim() || this.newProduct.price <= 0) {
      alert('Nombre y precio válidos son obligatorios');
      return;
    }
    if (this.newProduct.stock < 0) {
      alert('El stock no puede ser negativo');
      return;
    }

    this.vendorService.addProduct(this.newProduct).subscribe({
      next: () => {
        this.newProduct = { name: '', price: 0, stock: 0, category: 'Hojas', business_type_id: 1 };
        this.loadProducts();
      },
      error: (err: any) => alert('Error al crear producto: ' + (err.message || err))
    });
  }

  updateStock(product: any): void {
    if (product.newStock == null || product.newStock < 0) {
      alert('Stock no válido');
      return;
    }
    const updatedData = {
      name: product.name,
      price: product.price,
      stock: product.newStock,
      category: product.category,
      business_type_id: product.business_type_id,
      is_active: product.newStock > 0 ? 1 : 0
    };
    this.vendorService.updateProduct(product.id, updatedData).subscribe({
      next: () => this.loadProducts(),
      error: (err: any) => alert('Error al actualizar stock: ' + (err.message || err))
    });
  }
}