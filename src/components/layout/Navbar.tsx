'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Heart, LogOut, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { navLinks } from '@/lib/constants';
import { hasClientSession } from '@/lib/auth-client';
import { useCartStore } from '@/store/cart-store';
import { useAuthStore } from '@/store/auth-store';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const itemCount = useCartStore((state) => state.itemCount);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearUser = useAuthStore((state) => state.clearUser);
  const [open, setOpen] = useState(false);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setHasSession(hasClientSession());
  }, [pathname, isAuthenticated]);

  if (pathname === '/auth/signup') {
    return null;
  }

  function handleLogout() {
    Cookies.remove('etk_session', { path: '/' });
    Cookies.remove('etk_role', { path: '/' });
    clearUser();
    setHasSession(false);
    setOpen(false);
    toast.success('Logged out successfully');
    router.push('/auth/login');
  }

  const showLogout = isAuthenticated || hasSession;

  const desktopLinks = navLinks.map((link) => (
    <Link key={link.href} href={link.href} className={cn('nav-gold-link relative rounded-md px-1 py-2 text-[15px] font-semibold text-neutral-brown transition hover:text-spice-red', pathname === link.href && 'text-spice-red')}>
      {link.label}
    </Link>
  ));

  const mobileLinks = navLinks.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setOpen(false)}
      className={cn(
        'rounded-md px-3 py-3 text-base font-semibold text-neutral-brown transition hover:bg-neutral-beige hover:text-spice-red',
        pathname === link.href && 'bg-neutral-beige text-spice-red',
      )}
    >
      {link.label}
    </Link>
  ));

  return (
    <header role="navigation" className="sticky top-0 z-40 border-b border-gold/25 bg-neutral-cream/92 shadow-[0_12px_36px_rgba(74,49,44,.12)] backdrop-blur-xl">
      <div className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
        <Link href="/" className="flex min-w-fit items-center gap-3 text-neutral-brown" aria-label="Ezhil Thozhil Koodam home">
          <Image src="/logos/ezhil-logo.jpeg" alt="Ezhil Thozhil Koodam logo" width={44} height={44} priority className="rounded-md border border-gold/35 object-cover shadow-[0_8px_22px_rgba(231,213,197,.18)]" />
          <span className="hidden leading-tight sm:block">
            <span className="block font-heading text-2xl font-black tracking-normal text-primary">EZHIL</span>
            <span className="block text-[10px] font-bold uppercase tracking-[.18em] text-neutral-brown">THOZHIL KOODAM</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">{desktopLinks}</nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link href="/products" aria-label="Search products" className="grid h-10 w-10 place-items-center rounded-md text-neutral-brown hover:bg-gold/15 hover:text-spice-red"><Search className="h-5 w-5" /></Link>
          <Link href="/profile/wishlist" aria-label="Wishlist" className="grid h-10 w-10 place-items-center rounded-md text-neutral-brown hover:bg-gold/15 hover:text-spice-red"><Heart className="h-5 w-5" /></Link>
          {showLogout ? (
            <button type="button" aria-label="Logout" onClick={handleLogout} className="grid h-10 w-10 place-items-center rounded-md text-neutral-brown hover:bg-gold/15 hover:text-spice-red">
              <LogOut className="h-5 w-5" />
            </button>
          ) : (
            <Link href="/auth/login" aria-label="Login" className="grid h-10 w-10 place-items-center rounded-md text-neutral-brown hover:bg-gold/15 hover:text-spice-red"><User className="h-5 w-5" /></Link>
          )}
          <Link href="/cart" aria-label="Open cart" className="relative grid h-10 w-10 place-items-center rounded-md text-neutral-brown hover:bg-gold/15 hover:text-spice-red">
            <ShoppingCart className="h-5 w-5" />
            {itemCount ? <span className="absolute -right-1 -top-1 rounded-full bg-spice-red px-1.5 text-xs font-bold text-neutral-cream">{itemCount}</span> : null}
          </Link>
          <Button type="button" variant="ghost" size="sm" className="h-10 w-10 px-0 text-neutral-brown hover:bg-gold/15 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}><Menu className="h-5 w-5" /></Button>
        </div>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-primary/70 lg:hidden" onClick={() => setOpen(false)}>
          <aside className="ml-auto flex h-dvh w-[min(20rem,calc(100vw-2rem))] flex-col gap-4 bg-neutral-cream p-5 shadow-warm" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between gap-3">
              <span className="leading-none">
                <span className="block font-heading text-2xl font-black text-primary">EZHIL</span>
                <span className="block text-[10px] font-bold uppercase tracking-[.18em] text-neutral-brown">THOZHIL KOODAM</span>
              </span>
              <Button type="button" variant="ghost" size="sm" className="h-10 w-10 px-0" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></Button>
            </div>
            <nav className="grid gap-1">{mobileLinks}</nav>
            {showLogout ? (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-auto flex items-center gap-3 rounded-md px-3 py-3 text-base font-semibold text-neutral-brown transition hover:bg-neutral-beige hover:text-spice-red"
              >
                <LogOut className="h-5 w-5" />
                Logout
              </button>
            ) : (
              <Link
                href="/auth/login"
                onClick={() => setOpen(false)}
                className="mt-auto flex items-center gap-3 rounded-md px-3 py-3 text-base font-semibold text-neutral-brown transition hover:bg-neutral-beige hover:text-spice-red"
              >
                <User className="h-5 w-5" />
                Login
              </Link>
            )}
          </aside>
        </div>
      ) : null}
    </header>
  );
}

