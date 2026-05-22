import { Spinner } from '@/components/ui/Spinner';

export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center bg-neutral-cream px-6 text-center">
      <div className="grid justify-items-center gap-4 rounded-lg border border-gold/25 bg-neutral-beige/70 p-8 shadow-warm">
        <Spinner />
        <div>
          <p className="font-heading text-2xl font-bold text-primary">Preparing something fresh</p>
          <p className="mt-1 text-sm text-neutral-brown">Roasting, grinding, and bringing the page to life.</p>
        </div>
      </div>
    </div>
  );
}
