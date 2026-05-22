import Script from 'next/script';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, Heart, Leaf, MapPin, PackageCheck, ShieldCheck, ShoppingCart, Star, Truck } from 'lucide-react';
import { getProductBySlug, products } from '@/data/products';
import { generateProductMeta } from '@/lib/seo';
import { formatPrice } from '@/lib/utils';
import { BreadCrumb } from '@/components/common/BreadCrumb';
import { ProductImageGallery } from '@/components/products/ProductImageGallery';
import { ProductTabs } from '@/components/products/ProductTabs';
import { ProductPurchaseActions } from '@/components/products/ProductPurchaseActions';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return product ? generateProductMeta(product) : {};
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const suggestions = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.nameEn,
    image: product.images,
    description: product.description,
    offers: { '@type': 'Offer', priceCurrency: 'INR', price: product.price },
  };

  return (
    <main className="product-detail-page">
      <Script id="product-jsonld" type="application/ld+json">{JSON.stringify(jsonLd)}</Script>
      <div className="product-detail-shell">
        <BreadCrumb items={[{ href: '/', label: 'Home' }, { href: '/products', label: 'Products' }, { href: `/products/${product.slug}`, label: product.nameEn }]} />

        <section className="product-detail-hero">
          <ProductImageGallery images={product.images} alt={product.name} />
          <div className="product-detail-info">
            <h1>{product.nameEn}</h1>
            <p className="product-detail-tamil">{product.nameTamil}</p>
            <div className="product-detail-rating">
              <span>{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-[#f2a000] text-[#f2a000]" />)}</span>
              <b>{product.rating}</b>
              <small>({product.reviewCount} Reviews)</small>
              <i />
              <small>1000+ Sold</small>
            </div>
            <div className="product-detail-price"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.originalPrice)}</del><span>Save {discount}%</span></div>
            <p className="product-detail-desc">{product.description}</p>
            <div className="product-detail-meta">
              <span><PackageCheck className="h-5 w-5" /><b>Net Weight</b>{product.weight}</span>
              <span><Clock className="h-5 w-5" /><b>Shelf Life</b>{product.shelfLife}</span>
              <span><MapPin className="h-5 w-5" /><b>Made in</b>Tamil Nadu</span>
            </div>
            <ProductPurchaseActions product={product} />
            <div className="product-detail-trust">
              <span><Truck className="h-5 w-5" /><b>Free Shipping</b><small>On orders above ₹499</small></span>
              <span><ShieldCheck className="h-5 w-5" /><b>Secure Payment</b><small>100% protected</small></span>
              <span><Leaf className="h-5 w-5" /><b>7 Days Return</b><small>No questions asked</small></span>
            </div>
          </div>
        </section>

        <section className="product-like-section">
          <div className="product-like-heading">
            <p>You may also like this product</p>
            <h2>Handpicked Pairings</h2>
            <span>Similar homemade favorites from the same family.</span>
          </div>
          <div className="product-like-grid">
            {suggestions.map((item) => {
              const itemDiscount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
              return (
                <article key={item.id} className="product-like-card">
                  <Link href={`/products/${item.slug}`} className="product-like-image">
                    <Image src={item.images[0]} alt={item.nameEn} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </Link>
                  <div className="product-like-copy">
                    <div className="product-like-badge-row">
                      <span><Star className="h-3.5 w-3.5 fill-current" /> Best Seller</span>
                      <Heart className="h-5 w-5" />
                    </div>
                    <h3>{item.nameEn}</h3>
                    <p>{item.nameTamil}</p>
                    <div className="product-like-rating">
                      {Array.from({ length: 5 }).map((_, index) => <Star key={index} className={index < Math.round(item.rating) ? 'h-4 w-4 fill-current' : 'h-4 w-4 fill-current opacity-35'} />)}
                      <small>{item.rating} ({item.reviewCount})</small>
                    </div>
                    <div className="product-like-price">
                      <strong>{formatPrice(item.price)}</strong>
                      <del>{formatPrice(item.originalPrice)}</del>
                      <span>{itemDiscount}% OFF</span>
                    </div>
                    <Link href={`/products/${item.slug}`} className="product-like-cart"><ShoppingCart className="h-5 w-5" />Add to Cart</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="product-detail-tabs"><ProductTabs product={product} /></section>
      </div>
    </main>
  );
}
