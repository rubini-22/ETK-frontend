import { Loader2 } from 'lucide-react';

export function Spinner() {
  return (
    <span className="relative grid h-16 w-16 place-items-center" aria-label="Loading" role="status">
      <span className="absolute inset-0 rounded-full border-2 border-gold/30" />
      <span className="absolute inset-2 rounded-full border-2 border-primary/20" />
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </span>
  );
}
