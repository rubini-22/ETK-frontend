import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';
import { story } from '@/data/story';

export function BrandStoryPreview() {
  return (
    <section className="grid overflow-hidden rounded-lg bg-[linear-gradient(135deg,#B8322A_0%,#E7D5C5_52%,#4A312C_100%)] text-neutral-beige shadow-warm md:grid-cols-[.9fr_1.1fr]">
      <div className="relative min-h-80">
        <Image src="/images/founders/etkfounderfinal.png" alt="Founder of Ezhil Thozhil Koodam" fill className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(74,49,44,.05),rgba(74,49,44,.72))]" />
      </div>
      <div className="p-6 md:p-10">
        <p className="text-sm font-bold uppercase tracking-[.24em] text-gold">Founder Story</p>
        <p className="mt-4 font-heading text-3xl leading-tight text-neutral-cream">"{story.quote}"</p>
        <p className="mt-5 font-bold text-gold">- {story.founder}</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-neutral-cream/12 bg-neutral-cream/8 p-4"><Leaf className="h-7 w-7 text-gold" /><span className="mt-3 block font-bold">Clean Ingredients</span></div>
          <div className="rounded-lg border border-neutral-cream/12 bg-neutral-cream/8 p-4"><HeartHandshake className="h-7 w-7 text-gold" /><span className="mt-3 block font-bold">Family Trust</span></div>
          <div className="rounded-lg border border-neutral-cream/12 bg-neutral-cream/8 p-4"><ShieldCheck className="h-7 w-7 text-gold" /><span className="mt-3 block font-bold">Secure Shopping</span></div>
        </div>
        <Link href="/our-story" className="mt-7 inline-flex items-center gap-2 font-bold text-gold hover:text-neutral-cream">
          Read the story <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

