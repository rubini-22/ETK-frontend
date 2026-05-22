'use client';

import { testimonials } from '@/data/testimonials';
import { ReviewCard } from '@/components/reviews/ReviewCard';

export function TestimonialsCarousel() {
  const items = testimonials.slice(0, 6);

  return (
    <div className="home-testimonial-shell">
      <div className="home-testimonial-track">
        {[...items, ...items].map((item, index) => (
          <div key={`${item.name}-${index}`} className="home-testimonial-card">
            <ReviewCard name={item.name} product={`${item.location} · ${item.product}`} text={item.text} rating={item.rating} />
          </div>
        ))}
      </div>
    </div>
  );
}
