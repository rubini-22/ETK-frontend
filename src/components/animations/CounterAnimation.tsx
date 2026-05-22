'use client';

import { motion } from 'framer-motion';

export function CounterAnimation({ value, label }: { value: string; label: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-center">
      <p className="font-heading text-4xl font-bold text-gold">{value}</p>
      <p className="mt-2 text-sm font-semibold text-neutral-beige">{label}</p>
    </motion.div>
  );
}
