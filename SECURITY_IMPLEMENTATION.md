# Ezhil Thozhil Koodam Security Implementation

This frontend includes the controls it can enforce directly and documents the backend and operations controls required before production launch.

## Frontend Controls Already Implemented

- Security headers are configured in `next.config.js`: HSTS, CSP, frame denial, content type sniffing protection, referrer policy, permissions policy, COOP, and CORP.
- Protected routes are denied by default in `src/proxy.ts` for `/recipes`, `/checkout`, `/profile`, and `/admin`.
- Admin routes require the `etk_role=admin` cookie and redirect to admin login if the role is missing.
- Login redirects preserve the originally requested route with a safe same-origin `redirect` parameter.
- Client requests use `withCredentials`, JSON content type, and CSRF header forwarding in `src/services/api.ts`.
- Demo auth avoids localStorage token storage; production JWTs must be set by the backend in `httpOnly`, `secure`, `sameSite=strict` cookies.
- Add-to-cart actions redirect unauthenticated users to login before mutating the local cart.

## Backend Controls Required

- Enforce role and user ID checks on every backend route. Never trust frontend route guards.
- Hash passwords with bcrypt `saltRounds=12` or Argon2. Never use MD5, SHA1, or raw SHA256 for passwords.
- Validate all inputs with server-side schemas. Use `express-validator` and `express-mongo-sanitize` for MongoDB payloads.
- Calculate order totals only on the backend from database product prices.
- Rate limit public routes: `/login` max 5 attempts, `/send-otp` max 3 attempts, and general API max 100 requests per 15 minutes.
- Store JWTs in `httpOnly`, `secure`, `sameSite=strict` cookies with 7 day expiry, blacklist on logout, and rotate after sensitive actions.
- Lock accounts after 5 failed login attempts and log failed logins with timestamp and IP.
- Verify Razorpay HMAC-SHA256 signatures before marking orders as paid.
- Return generic production errors to clients and log full context only server-side.
- Set `Cache-Control: no-store` on sensitive API responses and scrub passwords, card data, and tokens before logging.
- Block internal and private IP ranges for any user-supplied URL feature. Prefer direct file upload.

## Operations Checklist

- Use separate dev, staging, and production `.env` files. Never commit secrets.
- Enable MFA on Atlas, Vercel, Render, Cloudinary, Razorpay, and email accounts.
- Rotate API keys every 90 days and document emergency revocation steps.
- Run `npm audit --audit-level=high` before deployment and fix HIGH/CRITICAL CVEs.
- Use Razorpay hosted checkout only. Do not handle raw card numbers or CVVs.
- Enforce TLS 1.2 minimum, prefer TLS 1.3, and verify A/A+ grade with SSL Labs after deployment.
- Keep Atlas encryption at rest enabled, enable Atlas audit logs, and enable Render/Vercel access logs.
- Schedule daily Atlas backups and test restoration monthly.
- Define retention: orders 3 years, user accounts account duration plus 1 year, payment logs 5 years, security logs 1 year, abandoned carts 30 days.
- Maintain incident flow: Detect, Contain, Assess, Notify, Fix, Post-mortem.
