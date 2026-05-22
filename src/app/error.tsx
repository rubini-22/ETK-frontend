'use client';

import { ErrorBoundary } from '@/components/common/ErrorBoundary';

export default function Error({ error }: { error: Error & { digest?: string } }) {
  return <div className="mx-auto max-w-4xl px-4 py-16"><ErrorBoundary error={error} /></div>;
}
