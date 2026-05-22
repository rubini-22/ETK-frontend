import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-dashed border-primary/30 bg-neutral-cream p-10 text-center">
      <h2 className="font-heading text-3xl text-primary">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-neutral-brown">{text}</p>
      <Link href="/products" className="mt-5 inline-block"><Button>Shop Now</Button></Link>
    </div>
  );
}
