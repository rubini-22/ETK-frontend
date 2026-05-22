import { Star } from 'lucide-react';

export function RatingStars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className={index < Math.round(rating) ? 'h-4 w-4 fill-[#f2a000] text-[#f2a000]' : 'h-4 w-4 text-spice-bronze/50'} />
      ))}
    </span>
  );
}
