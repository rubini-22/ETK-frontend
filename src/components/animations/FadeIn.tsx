'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export function FadeIn({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 34, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-90px' }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
