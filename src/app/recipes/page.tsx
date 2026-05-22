import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Beaker,
  Bookmark,
  ChefHat,
  Clock3,
  Flame,
  Flower2,
  Heart,
  Leaf,
  PackageCheck,
  ShoppingCart,
  Soup,
  Sprout,
  Star,
  Wheat,
} from 'lucide-react';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';

const recipeFilters = [
  { label: 'All Recipes', Icon: Flower2, active: true },
  { label: 'Masala', Icon: Flame },
  { label: 'Health Mix', Icon: Sprout },
  { label: 'Flour', Icon: Wheat },
  { label: 'Soup Mix', Icon: Soup },
];

const recipeCards = [
  { title: 'Classic Tiffin Sambar', tamil: 'டிபன் சாம்பார்', time: '35 min', level: 'Easy', image: '/images/categories/category-placeholder.png', placeholder: true },
  { title: 'Idli Podi Rice', tamil: 'இட்லி பொடி சாதம்', time: '10 min', level: 'Easy', image: '/images/banners/products-spice-bg.png' },
  { title: 'Ragi Breakfast Kanji', tamil: 'ராகி கஞ்சி', time: '12 min', level: 'Easy', image: '/images/banners/masala2-hero-bg.png' },
  { title: 'Kara Kulambu', tamil: 'கார குழம்பு', time: '25 min', level: 'Medium', image: '/images/banners/masala-hero-bg.png' },
];

const process = [
  { step: '01', title: 'Source Ingredients', text: 'We handpick the finest quality spices, lentils and herbs from trusted local farmers and natural sources.', Icon: Sprout },
  { step: '02', title: 'Slow Roast', text: 'Ingredients are slow roasted in small batches to enhance aroma, improve digestion and lock in natural oils.', Icon: Soup },
  { step: '03', title: 'Stone Grind', text: 'We use traditional stone grinders to grind spices slowly, preserving their nutrients and authentic taste.', Icon: Wheat },
  { step: '04', title: 'Fresh Pack', text: 'Ground fresh and packed with care in airtight containers to retain freshness and flavors for you.', Icon: PackageCheck },
];

const promises = [
  { title: 'No Preservatives', text: '100% Natural', Icon: Flame },
  { title: 'No Artificial Colors', text: 'Pure & Safe', Icon: Beaker },
  { title: 'Rich in Nutrients', text: 'Goodness in every spoon', Icon: Leaf },
  { title: 'Made with Love', text: 'From our home to yours', Icon: Heart },
];

const relatedProducts = products.slice(0, 4);

export default function RecipesPage() {
  return (
    <main className="recipe-redesign">
      <section className="recipe-collection-section">
        <div className="recipe-corner recipe-corner-left" aria-hidden="true" />
        <div className="recipe-corner recipe-corner-right" aria-hidden="true" />

        <div className="recipe-title-block">
          <span className="recipe-scroll-mark" aria-hidden="true"><Flower2 className="h-6 w-6" /></span>
          <h1>Recipe Collection</h1>
          <p>Homemade recipes with our masalas, made for your kitchen.</p>
        </div>

        <div className="recipe-filter-row" aria-label="Recipe categories">
          {recipeFilters.map(({ label, Icon, active }) => (
            <button key={label} type="button" className={active ? 'is-active' : undefined}>
              <Icon className="h-5 w-5" />
              {label}
            </button>
          ))}
        </div>

        <div className="recipe-card-grid">
          {recipeCards.map(({ title, tamil, time, level, image, placeholder }) => (
            <article key={title} className="recipe-collection-card">
              <div className="recipe-card-image">
                {placeholder ? (
                  <div className="recipe-placeholder">
                    <ChefHat className="h-16 w-16" />
                    <span>Recipe image placeholder</span>
                  </div>
                ) : (
                  <Image src={image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                )}
                <button type="button" aria-label={`Save ${title}`}>
                  <Bookmark className="h-6 w-6" />
                </button>
              </div>
              <div className="recipe-card-copy">
                <h2>{title}</h2>
                <p>{tamil}</p>
                <div>
                  <span><Clock3 className="h-4 w-4" />{time}</span>
                  <i />
                  <span><BarChart3 className="h-4 w-4" />{level}</span>
                </div>
                <Link href="/products">View Recipe <ArrowRight className="h-5 w-5" /></Link>
              </div>
            </article>
          ))}
        </div>

        <Link href="/products" className="recipe-more-button">
          <ChefHat className="h-6 w-6" />
          Explore More Recipes
          <ArrowRight className="h-5 w-5" />
        </Link>
      </section>

      <section className="recipe-process-section">
        <div className="recipe-title-block">
          <p className="recipe-eyebrow"><Leaf className="h-5 w-5" />From Our Kitchen To Yours<Leaf className="h-5 w-5" /></p>
          <h2>Traditional Preparation Process</h2>
          <span className="recipe-scroll-mark" aria-hidden="true"><Flower2 className="h-6 w-6" /></span>
          <p>We follow age-old traditional methods to bring out authentic flavors and maximum nutrition in every pack.</p>
        </div>

        <div className="recipe-process-grid">
          {process.map(({ step, title, text, Icon }) => (
            <article key={title} className="recipe-process-card">
              <div className="recipe-process-icon">
                <Icon className="h-12 w-12" />
                <b>{step}</b>
              </div>
              <h3>{title}</h3>
              <span />
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="recipe-promise-strip">
          {promises.map(({ title, text, Icon }) => (
            <div key={title}>
              <span><Icon className="h-7 w-7" /></span>
              <strong>{title}</strong>
              <small>{text}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="recipe-related-section">
        <div className="recipe-title-block">
          <h2>Related Products</h2>
          <span className="recipe-scroll-mark" aria-hidden="true"><Flower2 className="h-6 w-6" /></span>
          <p>Handpicked favorites that pair perfectly with your choice.</p>
        </div>

        <div className="recipe-related-grid">
          {relatedProducts.map((product) => (
            <article key={product.id} className="recipe-product-card">
              <Link href={`/products/${product.slug}`} className="recipe-product-image">
                <Image src={product.images[0]} alt={product.nameEn} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </Link>
              <div className="recipe-product-copy">
                <div className="recipe-product-badge-row">
                  <span><Star className="h-3.5 w-3.5 fill-current" />Best Seller</span>
                  <Heart className="h-6 w-6" />
                </div>
                <h3>{product.nameEn}</h3>
                <p>{product.nameTamil}</p>
                <div className="recipe-product-rating">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} className={index < Math.round(product.rating) ? 'h-4 w-4 fill-current' : 'h-4 w-4 fill-current opacity-35'} />)}
                  <span>{product.rating.toFixed(1)} ({product.reviewCount})</span>
                </div>
                <div className="recipe-product-price">
                  <strong>{formatPrice(product.price)}</strong>
                  {product.originalPrice ? <del>{formatPrice(product.originalPrice)}</del> : null}
                  {product.originalPrice ? <span>{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF</span> : null}
                </div>
                <Link href={`/products/${product.slug}`} className="recipe-cart-link">
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </Link>
              </div>
            </article>
          ))}
        </div>

        <Link href="/products" className="recipe-view-products">View All Products <ArrowRight className="h-5 w-5" /></Link>
      </section>
    </main>
  );
}
