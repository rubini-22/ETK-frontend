import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const spiceParticles = [
  'spice-particle spice-particle-turmeric spice-particle-1',
  'spice-particle spice-particle-chili spice-particle-2',
  'spice-particle spice-particle-coriander spice-particle-3',
  'spice-particle spice-particle-pepper spice-particle-4',
  'spice-particle spice-particle-turmeric spice-particle-5',
  'spice-particle spice-particle-chili spice-particle-6',
  'spice-particle spice-particle-coriander spice-particle-7',
  'spice-particle spice-particle-smoke spice-particle-8',
  'spice-particle spice-particle-smoke spice-particle-9',
];

const heroImageVersion = '20260521-1';

export function HeroSection() {
  return (
    <section className="hero-cinematic relative min-h-[calc(100svh-76px)] min-h-[calc(100vh-76px)] overflow-hidden bg-primary">
      <div className="hero-cinematic-bg" aria-hidden="true">
        <span className="hero-cinematic-image hero-cinematic-image-one" style={{ '--hero-image-url': `url('/images/banners/masala-hero-bg.png?v=${heroImageVersion}')` } as CSSProperties} />
        <span className="hero-cinematic-image hero-cinematic-image-two" style={{ '--hero-image-url': `url('/images/banners/masala2-hero-bg.png?v=${heroImageVersion}')` } as CSSProperties} />
      </div>
      <div className="reference-hero-overlay hero-cinematic-overlay" />
      <div className="spice-particle-field reference-particles" aria-hidden="true">
        {spiceParticles.map((particle) => <span key={particle} className={particle} />)}
      </div>

      <div className="relative z-10 grid min-h-[560px] w-full items-center gap-6 px-5 py-10 sm:px-8 sm:py-12 lg:h-full lg:grid-cols-[.45fr_.55fr] lg:px-12 lg:py-14 lg:gap-10">
        <div className="max-w-[560px]">
          <Badge className="border border-spice-red/20 px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm">Homemade in Tamil Nadu</Badge>
          <p className="mt-3 font-monotype-corsiva text-base text-gold sm:mt-6 sm:text-lg">Made for Good Health</p>
          <h1 className="mt-2 font-heading text-[clamp(2.05rem,11vw,3.75rem)] font-semibold leading-[1.03] text-neutral-cream sm:text-[clamp(2.35rem,6vw,3.75rem)]">
            Homemade <span className="text-gold">Masalas &</span> Health Mixes
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-beige/90 sm:mt-5 sm:text-lg sm:leading-8">
            Traditional recipes, carefully crafted with natural ingredients for your family&apos;s health.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 sm:mt-8">
            <Link href="/products">
              <Button size="lg" className="min-w-40 bg-spice-red text-neutral-cream shadow-[0_18px_38px_rgba(184,50,42,.28)] hover:bg-spice-red/90" rightIcon={<ArrowRight className="h-4 w-4" />}>Shop Now</Button>
            </Link>
          </div>
        </div>

        <div className="reference-bottle-hotspot-area hidden lg:block" aria-label="Featured product bottle stack" />
      </div>
    </section>
  );
}
