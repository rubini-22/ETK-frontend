import type { Product, ProductBenefit, ProductCategory } from '@/types/product';

const baseBenefits: ProductBenefit[] = [
  { icon: 'leaf', title: '100% Natural', description: 'Made without artificial colours, flavours, or preservatives for clean daily cooking.' },
  { icon: 'shield', title: 'Traditional Recipe', description: 'Prepared from family recipes that balance aroma, taste, and digestibility.' },
  { icon: 'heart', title: 'Supports Wellness', description: 'Whole spices and grains bring natural micronutrients into everyday meals.' },
  { icon: 'sparkles', title: 'Small Batch Freshness', description: 'Packed in careful batches so the flavour stays vibrant from first spoon to last.' },
];

const productsSeed: Array<[string, string, string, ProductCategory, number, boolean, boolean]> = [
  ['sambar-powder', 'Sambar Powder', 'சாம்பார் பொடி', 'masala', 149, true, true],
  ['kulambu-masala', 'Kulambu Masala', 'குழம்பு மசாலா', 'masala', 159, true, true],
  ['rasam-powder', 'Rasam Powder', 'ரசம் பொடி', 'masala', 139, false, true],
  ['chicken-masala', 'Chicken Masala', 'சிக்கன் மசாலா', 'masala', 179, true, false],
  ['milagu-jeeraga-powder', 'Milagu Jeeraga Powder', 'மிளகு சீரகப் பொடி', 'masala', 129, false, false],
  ['idli-podi', 'Idli Podi', 'இட்லி பொடி', 'masala', 119, true, true],
  ['ragi-health-mix', 'Ragi Health Mix', 'ராகி ஹெல்த் மிக்ஸ்', 'health-mix', 199, true, true],
  ['sathu-maavu', 'Sathu Maavu', 'சத்து மாவு', 'health-mix', 249, true, true],
  ['kambu-health-mix', 'Kambu Health Mix', 'கம்பு ஹெல்த் மிக்ஸ்', 'health-mix', 189, false, false],
  ['navadhanya-mix', 'Navadhanya Health Mix', 'நவதானிய ஹெல்த் மிக்ஸ்', 'health-mix', 259, false, true],
  ['kids-nutri-mix', 'Kids Nutri Mix', 'குழந்தைகள் ஊட்டச்சத்து மிக்ஸ்', 'health-mix', 279, true, false],
  ['ragi-flour', 'Ragi Flour', 'ராகி மாவு', 'flour', 99, false, true],
  ['kambu-flour', 'Kambu Flour', 'கம்பு மாவு', 'flour', 105, false, false],
  ['cholam-flour', 'Cholam Flour', 'சோளம் மாவு', 'flour', 109, false, false],
  ['rice-flour', 'Rice Flour', 'அரிசி மாவு', 'flour', 89, true, false],
  ['murungai-soup-mix', 'Moringa Soup Mix', 'முருங்கை சூப் மிக்ஸ்', 'soup-mix', 169, true, true],
  ['pepper-rasam-soup', 'Pepper Rasam Soup', 'மிளகு ரசம் சூப்', 'soup-mix', 149, false, false],
  ['tomato-herbal-soup', 'Tomato Herbal Soup', 'தக்காளி ஹெர்பல் சூப்', 'soup-mix', 159, false, false],
  ['turmeric-powder', 'Turmeric Powder', 'மஞ்சள் பொடி', 'natural-products', 99, true, true],
  ['coriander-powder', 'Coriander Powder', 'கொத்தமல்லி பொடி', 'natural-products', 109, false, false],
  ['cold-pressed-sesame-oil', 'Cold Pressed Sesame Oil', 'நல்லெண்ணெய்', 'natural-products', 329, true, true],
  ['palm-jaggery', 'Palm Jaggery', 'கருப்பட்டி', 'natural-products', 219, false, false],
  ['dry-ginger-powder', 'Dry Ginger Powder', 'சுக்கு பொடி', 'natural-products', 149, false, false],
];

const productPlaceholderImage = '/images/categories/category-placeholder.png';

export const products: Product[] = productsSeed.map(([slug, nameEn, nameTamil, category, price, isBestSeller, isFeatured], index) => ({
  id: `p${index + 1}`,
  slug,
  name: `${nameEn} / ${nameTamil}`,
  nameEn,
  nameTamil,
  category,
  price,
  originalPrice: Math.round(price * 1.18),
  images: [
    productPlaceholderImage,
    productPlaceholderImage,
    productPlaceholderImage,
    productPlaceholderImage,
    productPlaceholderImage,
  ],
  description: `${nameEn} is prepared in the Ezhil Thozhil Koodam homemade style using carefully cleaned ingredients, slow roasting, and measured stone grinding. It brings a warm Tamil kitchen aroma to daily meals while keeping the ingredient list honest and familiar.`,
  ingredients: [
    { name: 'Coriander', origin: 'Virudhunagar farms', benefit: 'Adds digestive support and a naturally citrusy aroma.' },
    { name: 'Cumin', origin: 'Tamil Nadu spice markets', benefit: 'Helps flavour balance and supports everyday digestion.' },
    { name: 'Black Pepper', origin: 'Western Ghats', benefit: 'Brings warmth and helps spice absorption.' },
  ],
  benefits: [
    ...baseBenefits,
    { icon: 'wheat', title: category === 'health-mix' ? 'Rich in Iron' : 'Balanced Aroma', description: category === 'health-mix' ? 'Millets and pulses help add plant-based iron to breakfast routines.' : 'Roasted ingredients release deep flavour without depending on additives.' },
    { icon: 'flame', title: 'Aids Digestion', description: 'Cumin, pepper, and traditional spice pairing are chosen to keep meals comforting.' },
  ],
  howToUse: [
    'Use a clean dry spoon for every serving.',
    category === 'health-mix' ? 'Mix two tablespoons with water or milk until smooth.' : 'Add one to two teaspoons while cooking for a family serving.',
    'Simmer gently so the natural aroma opens fully.',
    'Store airtight in a cool dry place after opening.',
  ],
  nutritionalInfo: [
    { label: 'Energy', per100g: '340 kcal' },
    { label: 'Protein', per100g: category === 'health-mix' ? '12 g' : '8 g' },
    { label: 'Carbohydrates', per100g: '58 g' },
    { label: 'Fat', per100g: '6 g' },
  ],
  rating: Number((4.4 + (index % 6) / 10).toFixed(1)),
  reviewCount: 24 + index * 7,
  stock: 12 + index,
  isBestSeller,
  isFeatured,
  weight: category === 'natural-products' && slug.includes('oil') ? '500 ml' : '250 g',
  shelfLife: category === 'natural-products' && slug.includes('oil') ? '9 months' : '6 months',
  tags: [category, 'homemade', 'no-preservatives', 'tamil-nadu'],
}));

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}
