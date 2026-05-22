'use client';

import Link from 'next/link';
import { ArrowRight, CalendarDays, Search, Star } from 'lucide-react';
import { useMemo, useState } from 'react';

const blogs = [
  {
    title: 'Why Homemade Sambar Powder Tastes Deeper',
    category: 'Masala Notes',
    date: '18 May 2026',
    text: 'A short guide to slow roasting, grinding texture, and why small-batch spice blends keep aroma alive.',
    featured: true,
  },
  {
    title: 'Ragi Health Mix for Everyday Breakfast',
    category: 'Health Mix',
    date: '16 May 2026',
    text: 'How traditional millet mixes can become a simple, filling morning routine for the whole family.',
    featured: true,
  },
  {
    title: 'Storing Masalas Without Losing Freshness',
    category: 'Kitchen Care',
    date: '12 May 2026',
    text: 'Airtight jars, dry spoons, and shade storage make a bigger difference than most people think.',
    featured: false,
  },
  {
    title: 'Pepper Rasam Soup and Comfort Cooking',
    category: 'Recipes',
    date: '10 May 2026',
    text: 'Warm pepper, cumin, and homemade soup mixes for quick comfort after long days.',
    featured: false,
  },
];

export default function HealthBenefitsPage() {
  const [showFeatured, setShowFeatured] = useState(false);

  const visibleBlogs = useMemo(
    () => (showFeatured ? blogs.filter((blog) => blog.featured) : blogs),
    [showFeatured],
  );

  return (
    <main className="blogs-bg min-h-screen px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-[1540px]">
        <div className="mb-9 grid gap-5 rounded-lg border border-neutral-cream/80 bg-neutral-cream/72 p-4 shadow-[0_18px_48px_rgba(74,49,44,.08)] backdrop-blur md:grid-cols-[1fr_auto] md:items-center">
          <label className="relative block">
            <Search className="absolute left-5 top-1/2 h-8 w-8 -translate-y-1/2 text-primary" />
            <input
              className="h-16 w-full rounded-lg border border-transparent bg-neutral-beige/55 pl-16 pr-5 text-lg text-primary outline-none transition placeholder:text-neutral-brown/55 focus:border-spice-red/25 focus:bg-neutral-cream focus:ring-2 focus:ring-spice-red/10"
              placeholder="Search recipes, health mixes, spice care..."
            />
          </label>
          <button
            type="button"
            onClick={() => setShowFeatured((current) => !current)}
            aria-pressed={showFeatured}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-4 text-base font-bold transition ${showFeatured ? 'bg-spice-red text-neutral-cream shadow-[0_16px_42px_rgba(184,50,42,.22)]' : 'bg-neutral-beige/45 text-primary hover:bg-neutral-beige/65'} `}
          >
            <Star className="h-4 w-4 text-current" />
            {showFeatured ? 'Show All Blogs' : 'Featured Blogs'}
          </button>
        </div>

        <div id="featured-blogs" className="grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {visibleBlogs.map((blog) => (
            <article
              key={blog.title}
              className="group overflow-hidden rounded-lg border border-gold/45 bg-neutral-cream shadow-[0_18px_45px_rgba(74,49,44,.08)] transition duration-300 hover:-translate-y-1 hover:border-spice-red/25 hover:shadow-[0_24px_58px_rgba(74,49,44,.13)] animate-blog-filter"
            >
              <div className="grid aspect-[4/3.25] place-items-center bg-[radial-gradient(circle_at_52%_36%,rgba(184,50,42,.2),transparent_42%),linear-gradient(180deg,#FAF8F4,#E7D5C5)] p-8">
                <div className="h-24 w-24 rounded-full border border-spice-red/20 bg-spice-red/10 shadow-[0_20px_36px_rgba(74,49,44,.12)]" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-spice-red px-3 py-1 text-xs font-bold uppercase text-neutral-cream">{blog.category}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-brown"><CalendarDays className="h-3.5 w-3.5" />{blog.date}</span>
                </div>
                <h2 className="mt-5 font-heading text-2xl font-bold leading-tight text-primary">{blog.title}</h2>
                <p className="mt-3 text-sm leading-6 text-neutral-brown">{blog.text}</p>
                <Link href="/recipes" className="mt-6 inline-flex items-center gap-2 font-bold text-spice-red">
                  Read More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
