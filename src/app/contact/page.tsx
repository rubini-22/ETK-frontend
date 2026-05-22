'use client';

import type { FormEvent } from 'react';
import Link from 'next/link';
import { ChevronRight, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { whatsappNumber } from '@/lib/constants';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/ui/Button';

type ContactValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const contactEmail = 'ezhilthozhilkoodam@gmail.com';
const kitchenMapUrl = 'https://www.google.com/maps/search/?api=1&query=KNK%20Rd%2C%20Erode%2C%20Tamil%20Nadu%20638003%2C%20India';

function getFormValue(formData: FormData, key: keyof ContactValues) {
  return String(formData.get(key) ?? '').trim();
}

function buildWhatsAppContactUrl(values: ContactValues) {
  const phone = whatsappNumber.replace(/\D/g, '');
  const message = [
    'New enquiry from Ezhil Thozhil Koodam website',
    '',
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Subject: ${values.subject}`,
    `Message: ${values.message}`,
  ].join('\n');

  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
}

export default function ContactPage() {
  function sendToWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const whatsappUrl = buildWhatsAppContactUrl({
      name: getFormValue(formData, 'name'),
      email: getFormValue(formData, 'email'),
      phone: getFormValue(formData, 'phone'),
      subject: getFormValue(formData, 'subject'),
      message: getFormValue(formData, 'message'),
    });

    window.location.assign(whatsappUrl);
  }

  return (
    <>
      <PageHero title="Contact Us" eyebrow="We are here to help">
        <p>Reach our Erode kitchen for orders, delivery questions, and product guidance.</p>
      </PageHero>
      <Section>
        <div className="contact-panel relative grid gap-7 lg:grid-cols-[1.15fr_.85fr]">
          <form id="contact-whatsapp-form" onSubmit={sendToWhatsApp} noValidate className="rounded-lg border border-gold/45 bg-neutral-cream p-5 shadow-[0_18px_46px_rgba(74,49,44,.1)] sm:p-6">
            <h2 className="font-heading text-2xl font-bold text-primary">Send us a message</h2>
            <span className="mt-3 block h-0.5 w-12 bg-spice-red" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input name="name" autoComplete="name" placeholder="Name" className="h-11 rounded-md border border-gold/50 bg-neutral-cream px-4 text-sm text-primary outline-none transition placeholder:text-neutral-brown/55 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
              <input name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="Phone Number" className="h-11 rounded-md border border-gold/50 bg-neutral-cream px-4 text-sm text-primary outline-none transition placeholder:text-neutral-brown/55 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
              <input name="email" type="email" autoComplete="email" placeholder="Email Address" className="h-11 rounded-md border border-gold/50 bg-neutral-cream px-4 text-sm text-primary outline-none transition placeholder:text-neutral-brown/55 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15 sm:col-span-2" />
              <textarea name="message" placeholder="Your Message" className="min-h-32 rounded-md border border-gold/50 bg-neutral-cream px-4 py-3 text-sm text-primary outline-none transition placeholder:text-neutral-brown/55 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15 sm:col-span-2" />
              <input name="subject" type="hidden" value="Contact page enquiry" />
            </div>
            <Button type="submit" className="mt-5 px-5">
              Send Message <ChevronRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="grid content-start gap-4">
            <a href={`https://wa.me/${whatsappNumber}`} className="group flex items-center gap-4 rounded-lg border border-spice-red/15 bg-neutral-cream p-4 shadow-[0_14px_34px_rgba(74,49,44,.08)] transition hover:-translate-y-0.5 hover:border-spice-red/35 hover:shadow-warm">
              <span className="grid h-12 w-12 place-items-center rounded-md bg-spice-red text-neutral-cream"><MessageCircle className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-primary">WhatsApp</span>
                <span className="block text-sm font-bold text-spice-red">+91 94447 23344</span>
              </span>
              <ChevronRight className="h-4 w-4 text-spice-red transition group-hover:translate-x-1" />
            </a>

            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}`} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-lg border border-gold/45 bg-neutral-cream p-4 shadow-[0_14px_34px_rgba(74,49,44,.08)] transition hover:-translate-y-0.5 hover:border-spice-red/25 hover:shadow-warm">
              <span className="grid h-12 w-12 place-items-center rounded-md bg-neutral-beige text-primary"><Mail className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-primary">Email</span>
                <span className="block break-words text-sm text-neutral-brown">{contactEmail}</span>
              </span>
              <ChevronRight className="h-4 w-4 text-spice-red transition group-hover:translate-x-1" />
            </a>

            <a href={kitchenMapUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-lg border border-gold/45 bg-neutral-cream p-4 shadow-[0_14px_34px_rgba(74,49,44,.08)] transition hover:-translate-y-0.5 hover:border-spice-red/25 hover:shadow-warm">
              <span className="grid h-12 w-12 place-items-center rounded-md bg-neutral-beige text-primary"><MapPin className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-primary">Our Kitchen</span>
                <span className="block text-sm text-neutral-brown">Erode, Tamil Nadu, India</span>
              </span>
              <ChevronRight className="h-4 w-4 text-spice-red transition group-hover:translate-x-1" />
            </a>

            <div className="group flex items-center gap-4 rounded-lg border border-gold/45 bg-neutral-cream p-4 shadow-[0_14px_34px_rgba(74,49,44,.08)]">
              <span className="grid h-12 w-12 place-items-center rounded-md bg-neutral-beige text-primary"><Clock className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-primary">Working Hours</span>
                <span className="block text-sm text-neutral-brown">Mon - Sat: 24 hrs</span>
                <span className="block text-sm text-neutral-brown">Sunday: Closed</span>
              </span>
              <ChevronRight className="h-4 w-4 text-spice-red" />
            </div>

            <Link href="/faq" className="inline-block"><Button variant="outline">Open FAQ</Button></Link>
          </div>
        </div>
      </Section>
    </>
  );
}
