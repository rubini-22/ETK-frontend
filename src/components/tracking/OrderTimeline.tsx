import { CheckCircle2, Circle, PackageCheck } from 'lucide-react';
import { orderSteps } from '@/lib/constants';

export function OrderTimeline() {
  return <div className="grid gap-4">{orderSteps.map((step, index) => <div key={step} className="flex gap-4 rounded-lg bg-neutral-beige p-4"><span className={index < 3 ? 'text-primary' : index === 3 ? 'animate-pulse text-gold' : 'text-spice-bronze/60'}>{index < 3 ? <CheckCircle2 /> : index === 3 ? <PackageCheck /> : <Circle />}</span><div><strong className="text-primary">{step}</strong><p className="text-sm text-neutral-brown">{index < 3 ? 'Completed on 17 May 2026' : index === 3 ? 'In progress now' : 'Pending update'}</p></div></div>)}</div>;
}
