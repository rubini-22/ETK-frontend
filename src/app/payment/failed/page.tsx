import Link from 'next/link';
import { XCircle } from 'lucide-react';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/ui/Button';
import { whatsappNumber } from '@/lib/constants';

export default function PaymentFailedPage() {
  return <><PageHero title="Payment Failed" eyebrow="Retry safely" /><Section><div className="rounded-lg bg-neutral-beige p-8 text-center"><XCircle className="mx-auto h-20 w-20 text-spice-red" /><p className="mt-4 text-neutral-brown">Your payment could not be verified. No order is marked paid until backend signature verification succeeds.</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/checkout"><Button>Retry Payment</Button></Link><a href={`https://wa.me/${whatsappNumber}`}><Button variant="outline">Contact Support</Button></a></div></div></Section></>;
}
