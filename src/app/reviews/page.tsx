'use client';

import { useState } from 'react';
import { testimonials } from '@/data/testimonials';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ReviewCard } from '@/components/reviews/ReviewCard';
import { ReviewForm } from '@/components/reviews/ReviewForm';
import { CustomerPhotos } from '@/components/reviews/CustomerPhotos';

export default function ReviewsPage() {
  const [open, setOpen] = useState(false);
  return <><PageHero title="Customer Reviews" eyebrow="4.8/5 overall" /><Section><div className="mb-6 rounded-lg bg-neutral-beige p-5"><p className="font-heading text-4xl text-gold">4.8/5</p>{[5, 4, 3, 2, 1].map((star) => <p key={star} className="mt-2 flex gap-3"><span>{star}★</span><span className="h-3 flex-1 rounded bg-neutral-beige"><span className="block h-3 rounded bg-gold" style={{ width: `${star * 18}%` }} /></span></p>)}</div><div className="mb-5 flex flex-wrap gap-2"><Button variant="outline">Rating</Button><Button variant="outline">Category</Button><Button variant="outline">Date</Button><Button onClick={() => setOpen(true)}>Write a Review</Button></div><div className="grid gap-5 md:grid-cols-3">{testimonials.map((item) => <ReviewCard key={item.name} name={item.name} product={item.product} text={item.text} rating={item.rating} />)}</div><div className="mt-8"><CustomerPhotos /></div><Modal open={open} title="Write a Review" onClose={() => setOpen(false)}><ReviewForm /></Modal></Section></>;
}
