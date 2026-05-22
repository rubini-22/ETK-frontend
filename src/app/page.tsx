import type { ReactNode } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { BestSellers } from '@/components/home/BestSellers';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { HealthBenefitsPreview } from '@/components/home/HealthBenefitsPreview';
import { HomeMotion } from '@/components/home/HomeMotion';
import { HeroSection } from '@/components/home/HeroSection';
import { OffersBanner } from '@/components/home/OffersBanner';
import { TestimonialsCarousel } from '@/components/home/TestimonialsCarousel';
import { WhatsAppCTA } from '@/components/home/WhatsAppCTA';

function Section({ title, eyebrow, children }: { title: string; eyebrow: string; children: ReactNode }) {
  return (
    <section className="premium-section home-luxury-section w-full px-5 py-12 sm:px-6 sm:py-14 lg:px-10">
      <FadeIn className="home-section-inner home-gsap-reveal">
        <div className="home-section-heading mb-7">
          <p className="home-section-eyebrow">{eyebrow}</p>
          <h2 className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">{title}</h2>
          <span aria-hidden="true" />
        </div>
        <div className="section-reveal">{children}</div>
      </FadeIn>
    </section>
  );
}

export default function Home() {
  return (
    <main className="home-page-shell">
      <HomeMotion />
      <HeroSection />
      <div className="home-bg-one">
        <Section title="Featured Products" eyebrow="Our Bestsellers"><FeaturedProducts /></Section>
        <Section title="Health Benefits" eyebrow="Everyday Wellness"><HealthBenefitsPreview /></Section>
        <Section title="Best Sellers" eyebrow="Handpicked By Our Customers"><BestSellers /></Section>
      </div>
      <div className="home-bg-two">
        <Section title="Customer Testimonials" eyebrow="What Our Customers Say"><TestimonialsCarousel /></Section>
        <Section title="WhatsApp Support" eyebrow="Need Help Choosing"><WhatsAppCTA /></Section>
        <CategoryGrid />
        <Section title="Current Offers" eyebrow="Special For You"><OffersBanner /></Section>
      </div>
    </main>
  );
}
