# Promi's World — Fashion E-commerce

A dark, responsive fashion storefront built with Next.js, TypeScript, Tailwind CSS and Supabase. Currency: Bangladeshi Taka (BDT).

## Included

- Responsive storefront, collection page, product detail pages
- Search, category filter and price sorting
- Persistent browser shopping cart
- Customer sign-up / sign-in with Supabase Auth
- Checkout with Cash on Delivery and bKash/Nagad payment selection
- Customer order tracking
- Admin product archive/create and order status management
- Supabase SQL schema with Row Level Security policies
- Vercel-ready Next.js project

## 1. Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The storefront displays demo products without Supabase, but authentication, database-backed checkout, admin and tracking require the setup below.

## 2. Configure Supabase

1. Create a project at https://supabase.com.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. In **Project Settings → API**, copy the Project URL and anon/public key.
4. Add them to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

5. In Supabase Authentication settings, configure your site URL and redirect URLs for local development and your Vercel domain.
6. Create a customer account on your site.
7. In Supabase SQL Editor, find your user UUID in Authentication → Users, then promote that account:

```sql
update public.profiles
set role = 'admin'
where id = 'YOUR_AUTH_USER_UUID';
```

Never place the Supabase `service_role` key in a `NEXT_PUBLIC_` variable or browser code.

### Add products

The admin page is at `/admin`. Sign in using the account promoted to admin. You can add products and archive products, and update order statuses. Upload product images to Supabase Storage or another image host and paste the public HTTPS URL into the image field.

## 3. Configure discount coupons

The cart currently demonstrates `WELCOME10` as a 10% preview coupon. For a production store, coupon validation and discount calculation must be moved server-side so customers cannot alter the discount in browser query parameters. The `coupons` table is included in the SQL schema for this next step.

## 4. bKash and Nagad payments — production requirement

The checkout UI includes bKash and Nagad options, but **live payments are not enabled by this starter project**. You need merchant onboarding/approval and credentials from the relevant provider or an authorized payment gateway.

Implement the official provider flow on the server only:
- Create a payment using server-held credentials.
- Redirect or present the provider's checkout as required.
- Verify the transaction with the provider server-to-server.
- Validate callback authenticity and amount/order reference.
- Mark an order paid only after successful verification.
- Add idempotency, expiry, error handling and reconciliation.

Do not accept screenshots or customer-submitted transaction IDs as proof of payment. Never put merchant secrets in frontend code. The placeholder `app/api/payments/route.ts` intentionally returns HTTP 501 until a real integration is implemented.

## 5. Deploy to GitHub and Vercel

### GitHub

Create an empty GitHub repository, then from this project directory:

```bash
git init
git add .
git commit -m "Initial Promi's World storefront"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/promis-world.git
git push -u origin main
```

### Vercel

1. Sign in at https://vercel.com and choose **Add New → Project**.
2. Import your GitHub repository.
3. Framework preset should be Next.js.
4. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Project → Settings → Environment Variables.
5. Deploy.
6. Add your deployed Vercel URL to Supabase Auth's allowed redirect URLs.

For every future GitHub push to `main`, Vercel can automatically build and deploy.

## 6. Before accepting real customers

This is a functional starter, not yet a fully audited production commerce system. Before launch:
- Implement server-side order creation and price/stock validation. Do not trust cart prices sent by the browser.
- Implement verified bKash/Nagad gateway transactions.
- Implement server-side coupon validation and redemption limits.
- Add order confirmation notifications, delivery charges, returns/refunds and privacy/terms pages.
- Add stock reservation/decrement logic and concurrency protection.
- Add rate limiting, bot protection, monitoring, backups and security review.
- Configure shipping zones, delivery fees and actual product photos.
- Review Supabase RLS policies and admin access with a security professional.

## Tech stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase Auth + PostgreSQL + Row Level Security
- Vercel hosting
