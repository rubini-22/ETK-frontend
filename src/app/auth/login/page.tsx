'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Cookies from 'js-cookie';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Phone } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import toast from 'react-hot-toast';
import { loginSchema } from '@/lib/validators';
import { useAuthStore } from '@/store/auth-store';

type LoginValues = z.infer<typeof loginSchema>;
type LoginMode = 'email' | 'otp';

const authImageVersion = '20260520-4';

export default function LoginPage() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect');
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState<LoginMode>('email');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  function finishLogin(email: string, method: string) {
    const safeRedirect = redirectTo?.startsWith('/') && !redirectTo.startsWith('//') ? redirectTo : null;
    const target = safeRedirect ?? '/profile';
    setUser({
      id: 'user-demo',
      name: 'Uma Customer',
      email,
      role: 'user',
    });
    const secure = typeof window !== 'undefined' && window.location.protocol === 'https:';
    Cookies.set('etk_session', 'user-demo-session', { sameSite: 'strict', secure, path: '/' });
    Cookies.set('etk_role', 'user', { sameSite: 'strict', secure, path: '/' });
    toast.success(`Login successful with ${method}`);
    router.push(target);
  }

  function completeEmailLogin(values: LoginValues) {
    finishLogin(values.email, 'email');
  }

  function continueWithGoogle() {
    finishLogin('user@example.com', 'Google');
  }

  function handleOtpAction() {
    if (!otpSent) {
      if (!/^[6-9]\d{9}$/.test(phone)) {
        toast.error('Enter a valid 10 digit mobile number');
        return;
      }
      setOtpSent(true);
      toast.success('Demo OTP sent. Use 123456');
      return;
    }

    if (otp !== '123456') {
      toast.error('Use demo OTP 123456');
      return;
    }

    finishLogin(`${phone}@phone.ezhil`, 'phone OTP');
  }

  return (
    <section
      className="auth-spice-bg grid place-items-center px-5 py-12 sm:px-8"
      style={{ '--auth-bg-image': `url('/images/auth/login-bg.png?v=${authImageVersion}')` } as CSSProperties}
    >
      <div className="auth-card relative z-10 w-full max-w-[546px] rounded-2xl px-8 py-9 sm:px-12 sm:py-11">
        <div className="text-center">
          <span className="auth-leaf-mark" aria-hidden="true"><span /></span>
          <h1 className="mt-4 font-heading text-[34px] font-bold leading-tight text-primary sm:text-[38px]">Welcome Back</h1>
          <p className="mt-2 text-[15px] text-neutral-brown">Login to continue your homemade journey.</p>
        </div>

        <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-md border border-gold/45 bg-neutral-cream/55 text-sm text-primary">
          <button type="button" onClick={() => setMode('email')} className={`flex h-12 items-center justify-center gap-3 font-semibold transition ${mode === 'email' ? 'bg-neutral-beige/80 text-spice-red shadow-sm' : 'bg-transparent text-primary'}`}>
            <Mail className="h-4 w-4" />
            Email
          </button>
          <button type="button" onClick={() => setMode('otp')} className={`flex h-12 items-center justify-center gap-3 font-semibold transition ${mode === 'otp' ? 'bg-neutral-beige/80 text-spice-red shadow-sm' : 'bg-transparent text-primary'}`}>
            <Phone className="h-4 w-4" />
            Phone OTP
          </button>
        </div>

        {mode === 'email' ? (
          <form onSubmit={handleSubmit(completeEmailLogin)} className="mt-8 grid gap-5">
            <label className="grid gap-2 text-sm font-semibold text-primary">
              Email Address
              <span className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/70" />
                <input {...register('email')} type="email" autoComplete="email" placeholder="user@example.com" className="h-12 w-full rounded-md border border-gold/45 bg-neutral-cream/40 px-12 text-[15px] text-primary outline-none transition placeholder:text-neutral-brown/45 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
              </span>
              {errors.email ? <span className="text-xs text-spice-red">{errors.email.message}</span> : null}
            </label>

            <label className="grid gap-2 text-sm font-semibold text-primary">
              Password
              <span className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/70" />
                <input {...register('password')} type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="Password@123" className="h-12 w-full rounded-md border border-gold/45 bg-neutral-cream/40 px-12 pr-14 text-[15px] text-primary outline-none transition placeholder:text-neutral-brown/45 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
                <button type="button" aria-label="Show or hide password" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                  {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </span>
              {errors.password ? <span className="text-xs text-spice-red">{errors.password.message}</span> : null}
            </label>

            <div className="flex items-center justify-between gap-3 text-sm">
              <Link href="/auth/forgot-password" className="font-semibold text-spice-red">Forgot Password?</Link>
              <Link href="/auth/signup" className="font-semibold text-spice-red">Create account</Link>
            </div>

            <button type="submit" className="mt-1 inline-flex h-12 items-center justify-center gap-3 rounded-md bg-spice-red text-[15px] font-bold text-neutral-cream shadow-[0_15px_34px_rgba(184,50,42,.24)] transition hover:bg-spice-red/90">
              Login
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <div className="mt-8 grid gap-5">
            <label className="grid gap-2 text-sm font-semibold text-primary">
              Phone Number
              <span className="relative">
                <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/70" />
                <input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="numeric" placeholder="9444723344" className="h-12 w-full rounded-md border border-gold/45 bg-neutral-cream/40 px-12 text-[15px] text-primary outline-none transition placeholder:text-neutral-brown/45 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
              </span>
            </label>
            {otpSent ? (
              <label className="grid gap-2 text-sm font-semibold text-primary">
                OTP
                <input value={otp} onChange={(event) => setOtp(event.target.value)} placeholder="123456" className="h-12 w-full rounded-md border border-gold/45 bg-neutral-cream/40 px-4 text-[15px] text-primary outline-none transition placeholder:text-neutral-brown/45 focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
              </label>
            ) : null}
            <button type="button" onClick={handleOtpAction} className="inline-flex h-12 items-center justify-center gap-3 rounded-md bg-spice-red text-[15px] font-bold text-neutral-cream shadow-[0_15px_34px_rgba(184,50,42,.24)] transition hover:bg-spice-red/90">
              {otpSent ? 'Verify OTP' : 'Send OTP'}
              <ArrowRight className="h-4 w-4" />
            </button>
            {otpSent ? <button type="button" onClick={() => { setOtpSent(false); setOtp(''); }} className="text-sm font-semibold text-primary">Change phone number</button> : null}
          </div>
        )}

        <div className="my-7 flex items-center gap-4 text-xs font-medium uppercase text-primary">
          <span className="h-px flex-1 bg-gold/35" />
          OR
          <span className="h-px flex-1 bg-gold/35" />
        </div>

        <button type="button" onClick={continueWithGoogle} className="flex h-12 w-full items-center justify-center gap-3 rounded-md border border-spice-red/70 bg-neutral-cream/35 text-[15px] font-semibold text-primary transition hover:bg-neutral-cream">
          <span className="font-bold text-[#4285f4]">G</span>
          Continue with Google
        </button>
      </div>
    </section>
  );
}
