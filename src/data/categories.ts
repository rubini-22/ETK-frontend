import type { ProductCategory } from '@/types/product';

export interface Category {
  id: ProductCategory;
  name: string;
  nameTamil: string;
  slug: ProductCategory;
  description: string;
  productCount: number;
  image: string;
}

export const categories: Category[] = [
  { id: 'masala', name: 'Masala', nameTamil: 'மசாலா', slug: 'masala', description: 'Stone-ground spice blends made in small batches for everyday Tamil cooking.', productCount: 6, image: '/images/categories/category-placeholder.png' },
  { id: 'health-mix', name: 'Health Mix', nameTamil: 'ஹெல்த் மிக்ஸ்', slug: 'health-mix', description: 'Nutritious millet and sprouted grain mixes for children, elders, and busy homes.', productCount: 5, image: '/images/categories/category-placeholder.png' },
  { id: 'flour', name: 'Flour', nameTamil: 'மாவு', slug: 'flour', description: 'Freshly milled traditional flours for tiffin, snacks, and wholesome meals.', productCount: 4, image: '/images/categories/category-placeholder.png' },
  { id: 'soup-mix', name: 'Soup Mix', nameTamil: 'சூப் மிக்ஸ்', slug: 'soup-mix', description: 'Comforting herbal and vegetable soup mixes with clean ingredient lists.', productCount: 3, image: '/images/categories/category-placeholder.png' },
  { id: 'natural-products', name: 'Natural Products', nameTamil: 'இயற்கை பொருட்கள்', slug: 'natural-products', description: 'Pure pantry staples, herbal powders, and natural wellness essentials.', productCount: 5, image: '/images/categories/category-placeholder.png' },
];
