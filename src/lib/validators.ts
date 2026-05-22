import { z } from 'zod';

const phoneRegex = /^[6-9]\d{9}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().regex(passwordRegex, 'Use 8+ chars, uppercase, number, and special character'),
});

export const signupSchema = loginSchema.extend({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().regex(phoneRegex, 'Enter a valid Indian mobile number'),
  confirmPassword: z.string(),
  terms: z.literal(true, { errorMap: () => ({ message: 'Accept terms to continue' }) }),
  notRobot: z.literal(true, { errorMap: () => ({ message: 'Confirm you are not a robot' }) }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const addressSchema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(phoneRegex),
  line1: z.string().min(5),
  line2: z.string().optional(),
  city: z.string().min(2),
  state: z.string().min(2),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
});

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().regex(phoneRegex),
  subject: z.string().min(2),
  message: z.string().min(10),
});

export const otpSchema = z.object({
  otp: z.string().regex(/^\d{6}$/),
});
