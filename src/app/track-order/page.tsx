'use client';

import type { CSSProperties } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Check, FileText, Gift, Headphones, Home, MapPin, Package, Truck } from 'lucide-react';

const trackAssetVersion = '20260520-1';

const steps = [
  { title: 'Order Placed', time: '17 May 2026 • 10:24 AM', status: 'Completed', Icon: Check },
  { title: 'Order Confirmed', time: '17 May 2026 • 11:02 AM', status: 'Completed', Icon: Check },
  { title: 'Packed', time: '17 May 2026 • 02:35 PM', status: 'Completed', Icon: Package },
  { title: 'Shipped', time: '18 May 2026 • 09:15 AM', status: 'In Progress', Icon: Truck, active: true },
  { title: 'Out for Delivery', time: 'Expected on 22 May 2026', status: 'Pending', Icon: MapPin },
  { title: 'Delivered', time: 'Expected on 22 May 2026', status: 'Pending', Icon: Home },
];

export default function TrackOrderPage() {
  return (
    <section className="track-reference-page px-4 py-12 sm:px-6 lg:px-8" style={{ '--track-bg': `url('/images/track-order/track-order-bg.png?v=${trackAssetVersion}')` } as CSSProperties}>
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="grid gap-7 lg:grid-cols-[1fr_520px] lg:items-center">
          <div>
            <h1 className="font-heading text-5xl font-bold text-primary sm:text-6xl">Track Your Order</h1>
            <p className="mt-4 text-lg text-neutral-brown">Follow your handcrafted ETK masalas from our kitchen to your doorstep.</p>
            <div className="mt-5 flex w-44 items-center gap-3 text-gold"><span className="h-px flex-1 bg-gold/60" /><Gift className="h-4 w-4" /><span className="h-px flex-1 bg-gold/60" /></div>
          </div>
          <div className="rounded-xl border border-gold/35 bg-neutral-cream/78 p-6 shadow-[0_18px_48px_rgba(74,49,44,.12)] backdrop-blur">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div><p className="font-bold text-primary">Order ID</p><p className="mt-2 text-xl font-bold text-spice-red">ETK-2026-001</p></div>
              <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-spice-red px-6 font-bold text-neutral-cream shadow-[0_14px_30px_rgba(184,50,42,.22)]"><FileText className="h-4 w-4" /> View Invoice</button>
            </div>
          </div>
        </motion.div>

        <div className="mt-9 grid gap-7 lg:grid-cols-[minmax(0,1fr)_380px]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }} className="rounded-2xl border border-gold/35 bg-neutral-cream/78 p-6 shadow-[0_22px_60px_rgba(74,49,44,.12)] backdrop-blur sm:p-8">
            <div className="grid gap-4">
              {steps.map(({ title, time, status, Icon, active }, index) => (
                <div key={title} className={`relative grid grid-cols-[70px_1fr_auto] items-center gap-4 rounded-xl px-4 py-4 ${active ? 'border border-gold/45 bg-[#fff7e9]' : ''}`}>
                  {index < steps.length - 1 ? <span className={`absolute left-[49px] top-16 h-12 border-l-2 border-dashed ${index < 3 ? 'border-green-700' : 'border-gold/45'}`} /> : null}
                  <span className={`relative z-10 grid h-14 w-14 place-items-center rounded-full border-4 bg-neutral-cream shadow-md ${status === 'Completed' ? 'border-green-100 text-white' : active ? 'border-neutral-cream text-spice-red' : 'border-neutral-cream text-primary'}`}>
                    <span className={`grid h-11 w-11 place-items-center rounded-full ${status === 'Completed' ? 'bg-green-700' : active ? 'bg-neutral-cream' : 'bg-neutral-beige'}`}><Icon className="h-5 w-5" /></span>
                  </span>
                  <div><h2 className={`font-heading text-xl font-bold ${active ? 'text-spice-red' : 'text-primary'}`}>{title}</h2><p className="mt-1 text-sm text-neutral-brown">{time}</p></div>
                  <span className={`rounded-md px-3 py-2 text-xs font-bold ${status === 'Completed' ? 'bg-green-100 text-green-800' : active ? 'bg-red-50 text-spice-red' : 'bg-gold/15 text-gold'}`}>{status}</span>
                </div>
              ))}
            </div>
            <div className="mt-7 flex items-center gap-5 rounded-xl border border-gold/35 bg-[#fff7e9] p-5">
              <span className="grid h-12 w-12 place-items-center rounded-md bg-gold/20 text-spice-red"><Gift className="h-6 w-6" /></span>
              <div><h3 className="font-heading text-lg font-bold text-primary">Thank you for choosing ETK!</h3><p className="text-sm text-neutral-brown">Every order supports traditional farmers and authentic flavors.</p></div>
              <p className="ml-auto hidden font-monotype-corsiva text-xl text-spice-red sm:block">Pure Spices, Pure Love</p>
            </div>
          </motion.div>

          <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.18 }} className="grid gap-5">
            <InfoCard icon={<CalendarDays />} title="Estimated Delivery"><p className="font-heading text-2xl font-bold text-spice-red">Arriving Tomorrow</p><p>22 May 2026</p><p>Between 10:00 AM - 6:00 PM</p><div className="mt-5"><p>Your Order is <span className="text-3xl text-spice-red">68%</span> Complete</p><span className="mt-2 block h-2 rounded-full bg-gold/25"><span className="block h-2 w-[68%] rounded-full bg-spice-red" /></span></div></InfoCard>
            <InfoCard icon={<MapPin />} title="Delivery Address"><p>Nithish Kumar</p><p>12/4, MGR Street, Vadapalani, Chennai - 600026, Tamil Nadu India</p></InfoCard>
            <InfoCard icon={<Truck />} title="Delivery Partner"><p className="font-bold">Delhivery</p><p>AWB: 1234 5678 9012</p></InfoCard>
            <InfoCard icon={<Headphones />} title="Need Help?"><p>WhatsApp +91 94447 23344</p><p>Email support@etkmasala.com</p></InfoCard>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-gold/35 bg-neutral-cream/78 p-6 shadow-[0_16px_42px_rgba(74,49,44,.1)] backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div><h2 className="font-heading text-xl font-bold text-primary">{title}</h2><div className="mt-4 text-sm leading-6 text-primary">{children}</div></div>
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold/20 text-primary">{icon}</span>
      </div>
    </div>
  );
}
