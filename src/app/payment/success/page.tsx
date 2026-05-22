'use client';

import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/ui/Button';

export default function PaymentSuccessPage() {
  return <><PageHero title="Order Placed Successfully!" eyebrow="Payment success" /><Section><div className="rounded-lg bg-neutral-beige p-8 text-center"><motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold/20 text-primary"><CheckCircle2 className="h-12 w-12" /></motion.div><p className="mt-5 text-primary">Order ID: ETK-2026-001 · Estimated delivery: 22 May 2026</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Button onClick={() => toast('Invoice will be available after order packing')}>Download Invoice</Button><Link href="/track-order"><Button variant="outline">Track Your Order</Button></Link><Link href="/products"><Button variant="ghost">Continue Shopping</Button></Link></div></div></Section></>;
}
