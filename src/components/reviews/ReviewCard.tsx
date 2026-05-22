import { BadgeCheck } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { RatingStars } from './RatingStars';

export function ReviewCard({ name, product, text, rating }: { name: string; product: string; text: string; rating: number }) {
  return (
    <Card className="home-review-card p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-bold text-primary">{name}</p>
          <p className="text-xs text-neutral-brown">{product}</p>
        </div>
        <BadgeCheck className="h-5 w-5 text-primary" aria-label="Verified customer" />
      </div>
      <div className="mt-3"><RatingStars rating={rating} /></div>
      <p className="mt-3 text-sm text-neutral-brown">{text}</p>
    </Card>
  );
}
