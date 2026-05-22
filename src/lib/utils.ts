import DOMPurify from 'dompurify';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function sanitizeText(value: string): string {
  if (typeof window === 'undefined') {
    return value.replace(/[<>]/g, '');
  }
  return DOMPurify.sanitize(value, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
}

export function formatPrice(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}

export function maskPhone(phone: string): string {
  const last = phone.slice(-5);
  return `+91 XXXXX ${last}`;
}

export function maskAddress(city: string, pincode: string): string {
  return `${city}, ${pincode}`;
}
