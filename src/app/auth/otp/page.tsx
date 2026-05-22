'use client';

import { useState } from 'react';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/ui/Button';

export default function OTPPage() {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  return <><PageHero title="OTP Verification" eyebrow="6 digit code" /><Section><div className="mx-auto max-w-md rounded-lg bg-neutral-beige p-6 text-center"><div className="flex justify-center gap-2">{digits.map((digit, index) => <input key={index} value={digit} onChange={(event) => { const value = event.target.value.replace(/\D/g, '').slice(0, 1); setDigits((items) => items.map((item, i) => (i === index ? value : item))); }} className="h-12 w-10 rounded-md border text-center text-xl" inputMode="numeric" />)}</div><p className="mt-4 text-sm">Resend OTP in 60s. Wrong OTP auto-clears after 3 attempts.</p><Button className="mt-5">Verify</Button></div></Section></>;
}
