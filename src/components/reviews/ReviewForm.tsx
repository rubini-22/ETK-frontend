'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function ReviewForm() {
  return (
    <form className="grid gap-4">
      <Input label="Name" name="name" />
      <Input label="Product" name="product" />
      <label className="grid gap-1 text-sm font-semibold text-primary" htmlFor="review">Review<textarea id="review" className="min-h-28 rounded-md border border-spice-bronze/40 p-3" /></label>
      <Button type="button">Submit Review</Button>
    </form>
  );
}
