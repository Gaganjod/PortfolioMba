# Dinkar Samyal — The Financial Universe

Interactive 3D & Financial Planning & Analysis (FP&A) personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Three.js / React Three Fiber, GSAP, Framer Motion, Lenis, and Recharts.

## Architecture

- `app/` — Root layout, SEO metadata, Open Graph image generator, `robots.ts`, `sitemap.ts`, and `/api/contact` route handler.
- `components/3d/` — Dynamically imported WebGL Three.js financial sphere, orbital chart structures, particles, and reduced-motion / non-WebGL SVG fallback.
- `components/hero/`, `about/`, `experience/`, `education/`, `skills/`, `dashboards/`, `certifications/`, `contact/`, `navigation/`, `motion/`, `ui/` — Modular section architecture.
- `lib/data/` — Centralized typed content (`portfolio.ts`) and clearly labeled illustrative sample analytics datasets (`dashboards.ts`).
- `public/resume/Dinkar-Samyal-Resume.pdf` — Downloadable resume PDF (configurable via `siteConfig.resumePdfPath` in `lib/data/portfolio.ts`).

## Local Development

```bash
npm install
npm run dev
```

## Replacing the Resume PDF

Replace `public/resume/Dinkar-Samyal-Resume.pdf` with the original PDF file, or update `siteConfig.resumePdfPath` in `lib/data/portfolio.ts`.

## Contact Form Email Configuration (Vercel / Production)

Copy `.env.example` to `.env.local` or configure environment variables in your Vercel project settings:

- `RESEND_API_KEY`: API key for server-side email delivery via Resend.
- `CONTACT_FROM_EMAIL`: Verified sender identity.
- `CONTACT_TO_EMAIL`: Recipient inbox (`dinkarsamyal@gmail.com`).
- `CONTACT_WEBHOOK_URL`: Optional alternative server-side webhook destination.
