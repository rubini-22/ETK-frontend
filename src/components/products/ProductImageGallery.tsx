'use client';

import Image from 'next/image';
import { Award, Leaf, Search, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

const badges = [
  { label: '100% Homemade', Icon: Award },
  { label: 'No Preservatives', Icon: ShieldCheck },
  { label: 'Tamil Traditional Recipe', Icon: Leaf },
];

export function ProductImageGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(images[0]);
  return (
    <div className="product-detail-gallery">
      <div className="product-detail-main-image">
        <div className="product-detail-badges">
          {badges.map(({ label, Icon }) => <span key={label}><Icon className="h-4 w-4" />{label}</span>)}
        </div>
        <Image src={active} alt={alt} width={900} height={900} priority className="aspect-square w-full object-cover" />
        <button type="button" aria-label="Zoom product image" className="product-detail-zoom"><Search className="h-4 w-4" /></button>
      </div>
    </div>
  );
}
