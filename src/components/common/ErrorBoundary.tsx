'use client';

export function ErrorBoundary({ error }: { error?: Error }) {
  return <div className="rounded-lg border border-spice-red/30 bg-neutral-beige p-6 text-spice-red">Something went wrong. {error?.message}</div>;
}
