import type { Metadata } from 'next';
import type { Product } from '@/types/product';

const siteName = 'Ezhil Thozhil Koodam';

export function pageMeta(title: string, description: string): Metadata {
  return {
    title: `${title} | ${siteName}`,
    description,
    openGraph: { title, description, siteName },
  };
}

export function generateProductMeta(product: Product): Metadata {
  return {
    title: `${product.nameEn} | ${siteName}`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.nameEn,
      description: product.description.slice(0, 160),
      images: [{ url: product.images[0] }],
    },
  };
}
