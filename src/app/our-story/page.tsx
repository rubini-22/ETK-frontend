import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Beaker,
  BookOpen,
  CheckCircle2,
  CookingPot,
  Heart,
  Home,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Truck,
  UsersRound,
} from 'lucide-react';

const journey = [
  {
    year: '2019',
    title: 'Teaching & Traditional Roots',
    text: 'Years of mentoring students shaped a patient, careful way of building things with meaning.',
    Icon: BookOpen,
    align: 'right',
  },
  {
    year: '2022',
    title: 'Ezhil Thozhil Koodam Was Born',
    text: 'A love for honest Tamil food became a small home-kitchen journey.',
    Icon: CookingPot,
    align: 'left',
  },
  {
    year: '2024',
    title: 'Trusted by Tamil Families',
    text: 'Carefully made batches began reaching homes that wanted familiar taste without shortcuts.',
    Icon: UsersRound,
    align: 'right',
  },
  {
    year: 'Today',
    title: 'Homemade Goodness Across Homes',
    text: 'Masalas, health mixes, and pantry staples now travel with the same kitchen care.',
    Icon: Home,
    align: 'left',
  },
];

const process = [
  { label: 'Source', text: 'Ingredients are chosen from trusted local partners.', Icon: Sprout },
  { label: 'Clean', text: 'Every batch is cleaned and checked carefully.', Icon: ShieldCheck },
  { label: 'Roast', text: 'Slow roasting brings aroma and depth to every spice.', Icon: Sparkles },
  { label: 'Grind', text: 'Traditional grinding keeps the taste intact.', Icon: CookingPot },
  { label: 'Pack', text: 'Fresh batches are sealed with care.', Icon: PackageCheck },
  { label: 'Deliver', text: 'Products are sent safely to your pantry.', Icon: Truck },
];

const trust = [
  { value: '500+', label: 'Happy Customers', Icon: UsersRound },
  { value: '50+', label: 'Homemade Products', Icon: ShoppingBag },
  { value: '100%', label: 'Homemade Promise', Icon: CheckCircle2 },
  { value: '0', label: 'Chemical Shortcuts', Icon: Beaker },
];

function Ornament() {
  return <span className="story-ornament" aria-hidden="true" />;
}

export default function OurStoryPage() {
  return (
    <main className="story-page text-primary">
      <section className="story-bg-one relative overflow-hidden">
        <div className="story-particle story-particle-one" aria-hidden="true" />
        <div className="story-particle story-particle-two" aria-hidden="true" />

        <div className="mx-auto grid min-h-[calc(100svh-76px)] w-full max-w-[1540px] items-center gap-10 px-6 py-14 lg:grid-cols-[1fr_.92fr] lg:px-11">
          <div className="story-reveal max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-gold">Engal Kadhai</p>
            <h1 className="mt-5 max-w-[760px] font-heading text-[clamp(2.05rem,3.7vw,3.85rem)] font-bold leading-[1.08] text-primary">
              From a professor&apos;s desk to a traditional Tamil pantry
            </h1>
            <Ornament />
            <p className="mt-7 max-w-2xl text-[1.02rem] leading-8 text-neutral-brown">
              Ezhil Thozhil Koodam began with a simple belief: food made for families should be honest,
              homemade, chemical-free, and full of the taste we grew up with.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/products" className="story-button story-button-primary">
                Shop Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="story-button story-button-outline">Contact Us</Link>
            </div>
          </div>

          <div className="story-reveal story-delay-1 relative mx-auto w-full max-w-[650px]">
            <div className="relative aspect-[1.02/1] overflow-hidden rounded-lg border border-gold/20 bg-neutral-beige shadow-[0_22px_70px_rgba(74,49,44,.14)]">
              <Image
                src="/images/founders/etkfounderfinal.png?v=20260520-2"
                alt="Founder of Ezhil Thozhil Koodam"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, calc(100vw - 48px)"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <section className="mx-auto w-full max-w-[1180px] px-6 pb-20 pt-10 lg:px-10">
          <div className="story-section-heading story-reveal text-center">
            <p>Our Story</p>
            <h2>Our Journey</h2>
            <Ornament />
            <span>A journey rooted in tradition, driven by passion, and dedicated to nourishing every home.</span>
          </div>

          <div className="story-timeline mt-12">
            {journey.map(({ year, title, text, Icon, align }, index) => (
              <article key={year} className={`story-timeline-item story-reveal story-delay-${Math.min(index + 1, 3)} ${align === 'left' ? 'story-timeline-left' : 'story-timeline-right'}`}>
                <div className="story-timeline-icon">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="story-timeline-content">
                  <p className="story-year">{year}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="story-quote story-reveal">Every spice carries a memory.</p>
        </section>
      </section>

      <section className="story-bg-two relative overflow-hidden px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1540px]">
          <div className="story-section-heading story-reveal text-center">
            <p>Traditional Preparation Process</p>
            <h2>Made slowly, packed fresh</h2>
            <Ornament />
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3 xl:grid-cols-6">
            {process.map(({ label, text, Icon }, index) => (
              <article key={label} className="story-process-card story-reveal">
                <div className="story-process-icon"><Icon className="h-7 w-7" /></div>
                <p className="story-step">{String(index + 1).padStart(2, '0')}</p>
                <h3>{label}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-[.92fr_1fr]">
            <article className="story-dark-panel story-reveal">
              <LeafMark />
              <h2>Mission & Vision</h2>
              <Ornament />
              <p>
                To make trustworthy homemade Tamil pantry essentials available to every home, while becoming
                the most loved digital kitchen for traditional, natural, and preservative-free products.
              </p>
            </article>

            <article className="story-trust-panel story-reveal story-delay-1">
              <h2>Customer Trust Section</h2>
              <Ornament />
              <div className="mt-8 grid gap-0 sm:grid-cols-2">
                {trust.map(({ value, label, Icon }) => (
                  <div key={label} className="story-trust-item">
                    <span><Icon className="h-7 w-7" /></span>
                    <div>
                      <p>{value}</p>
                      <small>{label}</small>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <section className="story-cta story-reveal mt-14">
            <div>
              <CookingPot className="mx-auto h-8 w-8 text-primary/70" />
              <h2>Bring traditional taste home</h2>
              <Ornament />
            </div>
            <Link href="/products" className="story-button story-button-primary">
              Shop Now <ShoppingBag className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </section>
    </main>
  );
}

function LeafMark() {
  return (
    <span className="story-leaf-mark" aria-hidden="true">
      <Heart className="h-7 w-7" />
    </span>
  );
}
