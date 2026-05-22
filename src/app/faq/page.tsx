'use client';

import type { CSSProperties } from 'react';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Heart, Leaf, Package, RotateCcw, Search, Truck, WalletCards } from 'lucide-react';

const faqAssetVersion = '20260520-1';

const faqs = [
  { question: 'When will I receive my order?', answer: 'Most Tamil Nadu orders arrive in 2 to 4 working days. Other Indian cities usually arrive in 4 to 7 working days after dispatch.', Icon: WalletCards },
  { question: 'Do you deliver Pan India?', answer: 'Yes. We ship dry products such as masala powders, health mixes, flours, soup mixes, and natural pantry items across India.', Icon: Truck },
  { question: 'Is COD available?', answer: 'Cash on Delivery is available for selected pincodes. The checkout page will show COD when your address is eligible.', Icon: WalletCards },
  { question: 'How are the products packed?', answer: 'Every product is sealed carefully to preserve aroma, freshness, and pantry safety during transit.', Icon: Package },
  { question: 'What is your return and refund policy?', answer: 'If a product arrives damaged or incorrect, contact us within 48 hours with photos. Approved refunds are processed to the original payment method.', Icon: RotateCcw },
];

const values = [
  { title: '100% Natural', text: 'No artificial colors or preservatives', Icon: Leaf },
  { title: 'Traditional Recipes', text: 'Handcrafted using time-honored methods', Icon: WalletCards },
  { title: 'Premium Quality', text: 'Carefully sourced finest ingredients', Icon: Package },
  { title: 'Made in Tamil Nadu', text: 'Supporting local farmers and communities', Icon: Leaf },
  { title: 'Made with Love', text: 'Crafted with passion, for your family', Icon: Heart },
];

export default function FAQPage() {
  const [query, setQuery] = useState('');
  const filteredFaqs = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return faqs;
    return faqs.filter(({ question, answer }) => `${question} ${answer}`.toLowerCase().includes(term));
  }, [query]);

  return (
    <section className="faq-reference-page px-4 pb-12 pt-7 sm:px-6 lg:px-12" style={{ '--faq-bg': `url('/images/banners/faq-top-bg.png?v=${faqAssetVersion}')` } as CSSProperties}>
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold/20 text-spice-red shadow-[0_14px_32px_rgba(74,49,44,.1)]"><Search className="h-6 w-6" /></span>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">Frequently Asked Questions</h1>
          <div className="mx-auto mt-4 flex w-56 items-center gap-3 text-spice-red"><span className="h-px flex-1 bg-gold/60" /><span className="h-2 w-2 rounded-full bg-spice-red" /><span className="h-px flex-1 bg-gold/60" /></div>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-neutral-brown">Quick answers for ordering homemade Tamil food products from Ezhil Thozhil Koodam.</p>
          <div className="mx-auto mt-6 grid max-w-xl grid-cols-[1fr_auto] rounded-xl border border-gold/25 bg-neutral-cream/84 p-2 shadow-[0_16px_42px_rgba(74,49,44,.1)] backdrop-blur">
            <label className="flex items-center gap-3 px-4 text-neutral-brown">
              <Search className="h-5 w-5" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-neutral-brown/60" placeholder="Search your question..." />
            </label>
            <button type="button" onClick={() => setQuery('')} className="h-11 rounded-lg bg-spice-red px-7 font-bold text-neutral-cream">{query ? 'Clear' : 'Search'}</button>
          </div>
        </div>

        <div className="mt-9 rounded-2xl border border-gold/30 bg-neutral-cream/74 p-5 shadow-[0_22px_60px_rgba(74,49,44,.12)] backdrop-blur sm:p-7">
          <div className="grid gap-2">
            {filteredFaqs.map(({ question, answer, Icon }) => (
              <details key={question} open={Boolean(query.trim())} className="group rounded-xl border border-gold/35 bg-neutral-cream/72">
                <summary className="faq-summary flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-left font-bold text-primary">
                  <span className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-spice-red/8 text-spice-red"><Icon className="h-5 w-5" /></span>{question}</span>
                  <ChevronDown className="h-5 w-5 transition group-open:rotate-180" />
                </summary>
                <p className="border-t border-gold/25 px-16 pb-5 pt-3 text-sm leading-6 text-neutral-brown">{answer}</p>
              </details>
            ))}
            {!filteredFaqs.length ? <p className="rounded-xl border border-gold/35 bg-neutral-cream/72 px-4 py-5 text-center text-neutral-brown">No FAQ matched your search.</p> : null}
          </div>
        </div>

        <div className="mt-7 grid gap-4 rounded-2xl border border-gold/30 bg-neutral-cream/72 p-5 shadow-[0_18px_48px_rgba(74,49,44,.1)] sm:grid-cols-2 lg:grid-cols-5">
          {values.map(({ title, text, Icon }) => (
            <div key={title} className="flex items-center gap-4 lg:border-r lg:border-gold/30 lg:last:border-r-0">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-spice-red/8 text-spice-red"><Icon className="h-6 w-6" /></span>
              <span><strong className="block text-sm text-primary">{title}</strong><span className="text-xs text-neutral-brown">{text}</span></span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
