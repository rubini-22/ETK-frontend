import type { Metadata } from 'next';
import { Leaf, PackageCheck, RefreshCcw, ShoppingBag, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Ezhil Thozhil Koodam',
  description: 'Terms and conditions for shopping with Ezhil Thozhil Koodam.',
};

const sections = [
  { title: 'Orders and Payments', text: 'Orders placed through the website are subject to product availability, successful payment, and delivery serviceability for the entered address.', Icon: ShoppingBag },
  { title: 'Product Information', text: 'Our masalas, health mixes, flours, soup mixes, and natural products are prepared in small batches. Colour, texture, aroma, and pack appearance may vary slightly by batch.', Icon: PackageCheck },
  { title: 'Delivery', text: 'Estimated delivery timelines are shown for convenience and may change because of courier delays, weather, holidays, or address issues.', Icon: Truck },
  { title: 'Returns and Support', text: 'For product concerns, damaged packages, or order questions, contact us with your order ID and photos where applicable. Food products may have limited return eligibility for hygiene and safety reasons.', Icon: RefreshCcw },
  { title: 'Health and Usage', text: 'Health benefit notes are based on traditional ingredient use and general food knowledge. They are not medical advice. Please consult a healthcare professional for medical conditions or allergies.', Icon: Leaf },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="terms-page px-6 py-12 lg:px-10">
      <section className="mx-auto max-w-[1180px] text-center">
        <p className="terms-eyebrow">Shopping Policy</p>
        <h1>Terms and Conditions</h1>
        <span className="story-ornament mx-auto" />
        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-brown">
          These terms apply when you browse, create an account, or purchase products from <strong className="text-spice-red">Ezhil Thozhil Koodam.</strong>
        </p>
      </section>
      <section className="mx-auto mt-10 grid max-w-[1180px] gap-4">
        {sections.map(({ title, text, Icon }) => (
          <article key={title} className="terms-card">
            <span><Icon className="h-8 w-8" /></span>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
