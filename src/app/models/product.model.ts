// src/app/models/product.model.ts
export type MarketId = 'triangular' | 'cala-cala' | 'la-pampa';

// src/app/models/product.model.ts

// src/app/models/product.model.ts

export interface ProductCategory {
  name: string;
  products: Product[];
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
  category: string;
  stock: number;
  markets: string[];
  isFavorite: boolean;

  // Campos de estado
  inactive?: boolean;
  vendor_id?: number;
  vendor_name?: string;
  business_type?: string;

  // Campos para edición en frontend
  isEditing?: boolean;
  editForm?: {
    price: number;
    stock: number;
  };

  // Campo temporal para actualización de stock en vista de vendedor
  newStock?: number;
}