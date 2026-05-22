import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { categories } from '@/data/categories';
import { whatsappNumber } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="border-t-2 border-spice-red bg-neutral-cream text-primary">
      <div className="grid w-full gap-10 px-4 py-12 md:grid-cols-[1.1fr_.9fr_.9fr_1.1fr] lg:px-9">
        <div>
          <div className="flex items-center gap-4">
            <Image src="/logos/ezhil-logo.jpeg" alt="Ezhil Thozhil Koodam logo" width={76} height={76} className="rounded-full border border-spice-red/40 bg-neutral-cream object-cover p-1" />
            <h2 className="leading-none">
              <span className="block font-heading text-4xl font-black tracking-normal text-primary">EZHIL</span>
              <span className="block text-[13px] font-bold uppercase tracking-[.2em] text-spice-red">Thozhil Koodam</span>
            </h2>
          </div>
          <div className="mt-8 h-px w-24 bg-spice-red" />
          <p className="mt-7 max-w-xs text-sm leading-7 text-neutral-brown">Homemade Tamil food products crafted with tradition, trust, and everyday warmth.</p>
          <p className="mt-5 text-sm text-neutral-brown">Made with love in Tamil Nadu</p>
        </div>

        <div>
          <h3 className="font-bold uppercase text-spice-red">Quick Links</h3>
          <div className="mt-5 h-px w-16 bg-spice-red" />
          <div className="mt-7 grid gap-4 text-sm text-neutral-brown">
            {['Products', 'Offers', 'Subscriptions', 'FAQ', 'Track Order', 'Terms and Conditions'].map((item) => (
              <Link key={item} href={`/${item.toLowerCase().replaceAll(' ', '-')}`} className="inline-flex items-center gap-3 transition hover:text-spice-red">
                <ChevronRight className="h-4 w-4 text-spice-red" />
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold uppercase text-spice-red">Categories</h3>
          <div className="mt-5 h-px w-16 bg-spice-red" />
          <div className="mt-7 grid gap-4 text-sm text-neutral-brown">
            {categories.map((category) => (
              <Link key={category.slug} href={`/products/categories/${category.slug}`} className="inline-flex items-center gap-3 transition hover:text-spice-red">
                <ChevronRight className="h-4 w-4 text-spice-red" />
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold uppercase text-spice-red">Contact</h3>
          <div className="mt-5 h-px w-16 bg-spice-red" />
          <div className="mt-7 grid gap-4 text-sm text-neutral-brown">
            <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-spice-red" />ezhilthozhilkoodam@gmail.com</p>
            <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-spice-red" />WhatsApp: +91 94447 23344</p>
            <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-spice-red" />Coimbatore, Tamil Nadu, India</p>
          </div>
          <div className="mt-8 flex gap-4">
            <a href={`https://wa.me/${whatsappNumber}`} aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-full border border-spice-red/35 text-spice-red transition hover:bg-spice-red hover:text-neutral-cream"><MessageCircle className="h-5 w-5" /></a>
            <a href="https://instagram.com" aria-label="Instagram" className="grid h-12 w-12 place-items-center rounded-full border border-spice-red/35 text-spice-red transition hover:bg-spice-red hover:text-neutral-cream"><Instagram className="h-5 w-5" /></a>
            <a href="https://facebook.com" aria-label="Facebook" className="grid h-12 w-12 place-items-center rounded-full border border-spice-red/35 text-spice-red transition hover:bg-spice-red hover:text-neutral-cream"><Facebook className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="bg-spice-red px-4 py-6 text-center text-sm text-neutral-cream sm:text-base">Copyright (c) 2026 Ezhil Thozhil Koodam. All rights reserved.</div>
    </footer>
  );
}
