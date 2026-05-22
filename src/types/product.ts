export type ProductCategory = 'masala' | 'health-mix' | 'flour' | 'soup-mix' | 'natural-products';

export interface Ingredient {
  name: string;
  origin: string;
  benefit: string;
}

export interface ProductBenefit {
  icon: string;
  title: string;
  description: string;
}

export interface NutritionalInfo {
  label: string;
  per100g: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  nameTamil: string;
  category: ProductCategory;
  price: number;
  originalPrice: number;
  images: string[];
  description: string;
  ingredients: Ingredient[];
  benefits: ProductBenefit[];
  howToUse: string[];
  nutritionalInfo: NutritionalInfo[];
  rating: number;
  reviewCount: number;
  stock: number;
  isBestSeller: boolean;
  isFeatured: boolean;
  weight: string;
  shelfLife: string;
  tags: string[];
}
