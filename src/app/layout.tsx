import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'Ezhil Thozhil Koodam',
  description: 'Tamil homemade food products crafted with traditional recipes and clean ingredients.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const csrfToken = 'frontend-placeholder-csrf-token';
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <meta name="csrf-token" content={csrfToken} />
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
