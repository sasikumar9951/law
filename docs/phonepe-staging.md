# PhonePe Staging & Deployment Checklist

This document lists the steps and artifacts needed to provide a public staging URL to PhonePe for verification.

## What to provide to PhonePe

- Staging URL (public): `https://<staging-domain>`
- Redirect / callback URL: `https://<staging-domain>/api/payment/callback`
- Pages to verify: services listing page(s) where payments are initiated (send full paths)
- Merchant information: business name, contact email, phone

## Required environment variables (set in staging host)

- `PHONEPE_CLIENT_ID` — PhonePe client id
- `PHONEPE_CLIENT_SECRET` — PhonePe client secret (keep secret)
- `PHONEPE_CLIENT_VERSION` — integer, default `1`
- `PHONEPE_ENV` — `SANDBOX` or `PRODUCTION`
- `NEXT_PUBLIC_BASE_URL` — public URL used for redirects
- `PHONEPE_WEBHOOK_USERNAME` — webhook basic auth username
- `PHONEPE_WEBHOOK_PASSWORD` — webhook basic auth password
- Other app vars: `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`

## Prep steps (dev / ops)

1. Remove any hardcoded secrets (done).
2. Ensure `package.json` dependency for `pg-sdk-node` is accessible from the build environment.
   - If the private tgz URL is blocked, mirror the package or publish it to an accessible registry.
3. Configure staging database and set `DATABASE_URL`.
4. Configure environment variables in the staging host (Vercel environment variables recommended).
5. Run DB migrations / `prisma db push` on staging and `npx prisma generate` during build.
6. Deploy the site and confirm `/api/payment/initiate` and `/api/payment/callback` endpoints are publicly reachable.
7. Provide the staging URL and callback URL to PhonePe and request sandbox/production credentials as needed.

## Suggested message to PhonePe (copy/paste)

```
Hello PhonePe team,

Please review our staging site for PhonePe PG integration:
- Staging URL: https://<staging-domain>
- Redirect/callback URL: https://<staging-domain>/api/payment/callback
- Services listing page: https://<staging-domain>/services
- Merchant name: <Business name>

Please provide sandbox credentials (client_id, client_secret) for testing and the production credentials after verification.

Thanks,
<Your name>
```

## Quick local sandbox test

- Fill `.env` from `.env.example` with sandbox credentials
- Start dev server: `npm run dev`
- Call `POST /api/payment/initiate` to create an order and get `checkoutUrl`
