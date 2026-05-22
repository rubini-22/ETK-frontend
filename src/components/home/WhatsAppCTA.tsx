import { MessageCircle } from 'lucide-react';
import { whatsappNumber } from '@/lib/constants';

export function WhatsAppCTA() {
  return (
    <>
      <a href={`https://wa.me/${whatsappNumber}`} className="home-whatsapp-float fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-spice-red text-neutral-cream shadow-[0_16px_34px_rgba(184,50,42,.28)]" aria-label="Chat on WhatsApp at +91 94447 23344"><MessageCircle /></a>
      <section className="home-whatsapp-panel relative overflow-hidden rounded-lg border border-gold/70 bg-neutral-cream p-8 text-center text-primary shadow-warm md:p-10">
        <div className="absolute inset-x-0 top-0 h-1 bg-spice-red/85" />
        <div className="relative">
          <h2 className="font-heading text-4xl font-semibold">Need help choosing?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-brown">WhatsApp us at <a className="font-bold text-spice-red" href={`https://wa.me/${whatsappNumber}`}>+91 94447 23344</a> for product suggestions, bulk gifting, and order support.</p>
          <a href={`https://wa.me/${whatsappNumber}`} className="home-shine-button mt-6 inline-flex items-center gap-2 rounded-md bg-spice-red px-5 py-3 font-bold text-neutral-cream shadow-[0_18px_36px_rgba(184,50,42,.22)] transition hover:-translate-y-1 hover:bg-spice-red/90">
            <MessageCircle className="h-5 w-5" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

