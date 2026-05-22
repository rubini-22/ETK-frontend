'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';
import { signupSchema } from '@/lib/validators';

type SignupValues = z.infer<typeof signupSchema>;

const authImageVersion = '20260520-4';

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<SignupValues>({ resolver: zodResolver(signupSchema) });

  return (
    <section
      className="auth-spice-bg grid min-h-screen place-items-center px-5 py-10 sm:px-8"
      style={{ '--auth-bg-image': `url('/images/auth/signup-bg.png?v=${authImageVersion}')` } as CSSProperties}
    >
      <form onSubmit={handleSubmit(() => router.push('/auth/otp'))} className="auth-card relative z-10 w-full max-w-[500px] rounded-2xl px-8 py-8 sm:px-12 sm:py-10">
        <div className="text-center">
          <span className="auth-leaf-mark" aria-hidden="true"><span /></span>
          <h1 className="mt-4 font-heading text-[32px] font-bold leading-tight text-primary sm:text-[36px]">Create Your Account</h1>
          <p className="mt-2 text-[15px] text-neutral-brown">Join us and start your homemade journey today.</p>
        </div>

        <div className="mt-8 grid gap-4">
          <label className="grid gap-2 text-sm font-semibold text-primary">
            Full name
            <span className="relative">
              <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/70" />
              <input {...register('name')} autoComplete="name" placeholder="Enter your full name" className="h-11 w-full rounded-md border border-gold/45 bg-neutral-cream/40 px-12 text-[15px] text-primary outline-none transition placeholder:text-neutral-brown/45 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
            </span>
            {errors.name ? <span className="text-xs text-spice-red">{errors.name.message}</span> : null}
          </label>

          <label className="grid gap-2 text-sm font-semibold text-primary">
            Email
            <span className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/70" />
              <input {...register('email')} type="email" autoComplete="email" placeholder="Enter your email address" className="h-11 w-full rounded-md border border-gold/45 bg-neutral-cream/40 px-12 text-[15px] text-primary outline-none transition placeholder:text-neutral-brown/45 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
            </span>
            {errors.email ? <span className="text-xs text-spice-red">{errors.email.message}</span> : null}
          </label>

          <label className="grid gap-2 text-sm font-semibold text-primary">
            Phone
            <span className="relative">
              <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/70" />
              <input {...register('phone')} type="tel" inputMode="numeric" autoComplete="tel" placeholder="Enter your phone number" className="h-11 w-full rounded-md border border-gold/45 bg-neutral-cream/40 px-12 text-[15px] text-primary outline-none transition placeholder:text-neutral-brown/45 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
            </span>
            {errors.phone ? <span className="text-xs text-spice-red">{errors.phone.message}</span> : null}
          </label>

          <label className="grid gap-2 text-sm font-semibold text-primary">
            Password
            <span className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/70" />
              <input {...register('password')} type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Create a password" className="h-11 w-full rounded-md border border-gold/45 bg-neutral-cream/40 px-12 pr-14 text-[15px] text-primary outline-none transition placeholder:text-neutral-brown/45 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
              <button type="button" aria-label="Show or hide password" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </span>
            {errors.password ? <span className="text-xs text-spice-red">{errors.password.message}</span> : null}
          </label>

          <label className="grid gap-2 text-sm font-semibold text-primary">
            Confirm password
            <span className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/70" />
              <input {...register('confirmPassword')} type={showConfirmPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Confirm your password" className="h-11 w-full rounded-md border border-gold/45 bg-neutral-cream/40 px-12 pr-14 text-[15px] text-primary outline-none transition placeholder:text-neutral-brown/45 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
              <button type="button" aria-label="Show or hide confirm password" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </span>
            {errors.confirmPassword ? <span className="text-xs text-spice-red">{errors.confirmPassword.message}</span> : null}
          </label>
        </div>

        <div className="mt-5 grid gap-3 text-sm text-primary">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 rounded border-gold/50 accent-spice-red" {...register('terms')} />
            <span>I accept <Link href="/terms-and-conditions" className="font-semibold text-spice-red underline">terms and conditions</Link></span>
          </label>
          {errors.terms ? <p className="text-xs text-spice-red">{errors.terms.message}</p> : null}
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 rounded border-gold/50 accent-spice-red" {...register('notRobot')} />
            <span>I am not a robot</span>
          </label>
          {errors.notRobot ? <p className="text-xs text-spice-red">{errors.notRobot.message}</p> : null}
        </div>

        <button type="submit" className="mt-6 inline-flex h-12 w-full items-center justify-center gap-3 rounded-md bg-spice-red text-[15px] font-bold text-neutral-cream shadow-[0_15px_34px_rgba(184,50,42,.24)] transition hover:bg-spice-red/90">
          Verify OTP
          <ArrowRight className="h-4 w-4" />
        </button>

        <div className="mt-7 flex items-center gap-4 text-sm text-primary">
          <span className="h-px flex-1 bg-gold/25" />
          <span>Already have an account? <Link href="/auth/login" className="font-bold text-spice-red">Login</Link></span>
          <span className="h-px flex-1 bg-gold/25" />
        </div>
      </form>
    </section>
  );
}
