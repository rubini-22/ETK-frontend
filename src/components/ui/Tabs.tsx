'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export function Tabs({ tabs }: { tabs: TabItem[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? '');
  return (
    <div>
      <div className="flex gap-2 overflow-x-auto border-b border-neutral-beige">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActive(tab.id)} className={cn('relative px-4 py-3 text-sm font-semibold text-neutral-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spice-red', active === tab.id && 'text-spice-red')}>
            {tab.label}
            {active === tab.id ? <motion.span layoutId="tab-underline" className="absolute inset-x-2 bottom-0 h-1 rounded-t bg-spice-red" /> : null}
          </button>
        ))}
      </div>
      <div className="py-6">{tabs.find((tab) => tab.id === active)?.content}</div>
    </div>
  );
}
