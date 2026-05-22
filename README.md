# Ezhil Thozhil Koodam / எழில் தொழில் கூடம்

Tamil homemade food products e-commerce frontend built with Next.js 14, TypeScript, Tailwind CSS, Zustand, Framer Motion, React Hook Form, Zod, Axios, Razorpay-ready payment flow, and React Hot Toast.

## Tech Stack

- Next.js 14 App Router, React 18, TypeScript strict mode
- Tailwind CSS with exact brand colors
- Zustand for cart/auth/product/order/theme state
- Framer Motion animations
- React Hook Form + Zod validation
- Axios with CSRF and session interceptors
- DOMPurify for sanitising user-generated text

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.local.example` to `.env.local`. Only public, non-secret values are allowed:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_placeholder
NEXT_PUBLIC_WHATSAPP_NUMBER=919444723344
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Folder Structure

`src/app` contains all App Router pages, including products, cart, checkout, profile, auth, admin, contact, FAQ, and payment routes. `src/components` is grouped by domain. `src/data` provides mock products, categories, recipes, story, and testimonials until the backend is connected.

## Security

- All implemented forms use Zod schemas through React Hook Form.
- Text sanitisation helper uses DOMPurify for user-generated display.
- JWT is never stored in localStorage or sessionStorage; the frontend expects httpOnly backend cookies.
- Axios sends credentials, attaches CSRF tokens to mutating requests, clears auth on 401, and redirects on 403.
- Middleware protects cart, checkout, profile, and admin route groups.
- CSP, HSTS, frame, content-type, referrer, and permissions headers are configured in `next.config.js`.
- Razorpay script loads dynamically. Payment IDs are intended for backend HMAC-SHA256 verification before paid status.
- `.gitignore` excludes local environment files.

## Pre-Deployment Checklist

Run `npm audit` before every deployment. Fix all HIGH and CRITICAL vulnerabilities.

- Verify OWASP controls for XSS, CSRF, auth/session handling, and dependency hygiene.
- Confirm production TLS and secure cookies.
- Confirm no secrets are hardcoded or exposed through `NEXT_PUBLIC_`.
- Confirm all payment verification happens server-side.
- Confirm admin routes validate role server-side when backend is integrated.

## Design System

- Primary: `#1F4A3A`, `#2a6350`, `#163526`
- Gold: `#D4A52F`, `#E0B13A`
- Neutral: cream `#F2EFE7`, beige `#E8E1D6`, gray `#D9D9D9`, brown `#5A4332`, white, black
- Headings: Playfair Display
- Body: Poppins
