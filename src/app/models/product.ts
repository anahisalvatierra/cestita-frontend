export interface Product {
  id: number;               // ✅ ¡debe ser number!
  name: string;
  price: number;
  image?: string | null;
  inactive?: boolean;
}