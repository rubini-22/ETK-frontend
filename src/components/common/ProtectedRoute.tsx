'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';

export function ProtectedRoute({ children, role }: { children: ReactNode; role?: 'admin' | 'user' }) {
  const { isAuthenticated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) router.replace('/auth/login');
    if (role && user?.role !== role) router.replace('/');
  }, [isAuthenticated, role, router, user?.role]);

  return <>{children}</>;
}
