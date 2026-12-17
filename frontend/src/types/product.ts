import type { productCategories, vehicleCategories } from '../config/catalog';

export type ProductCategory = (typeof productCategories)[number]['id'];
export type VehicleCategory = (typeof vehicleCategories)[number]['id'];
export type ProductCondition = 'new' | 'used' | 'refurbished';

export type ProductPrice =
  | { mode: 'public'; amount: number }
  | { mode: 'quote' };

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  description: string;
  brand: string;
  category: ProductCategory;
  vehicles: VehicleCategory[];
  condition: ProductCondition;
  price: ProductPrice;
  stock: number;
  images: ProductImage[];
  featured: boolean;
  published: boolean;
  createdAt: string;
}

export type ProductDraft = Omit<
  Product,
  'id' | 'slug' | 'createdAt'
>;