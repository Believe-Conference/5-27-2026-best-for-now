# Believe Conference — Next.js

Premium scroll-narrative website for Believe Conference, Dallas, August 2027.

## Tech stack

- **Next.js 14** (App Router)
- **GSAP + ScrollTrigger** — scroll-driven animation
- **Lenis** — inertial smooth scrolling
- **CSS Modules** — scoped, performant styles
- **TypeScript** — type-safe components

## Local development

```bash
npm install
npm run dev
```

Opens at http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this entire folder to a GitHub repository (make sure folder structure is preserved — `app/`, `components/`, `public/` should appear as folders on GitHub).
2. In Vercel, **Add New → Project**, pick your repo, click **Deploy**.
3. Vercel auto-detects Next.js — no settings needed.
4. Add `believeconferences.com` in Settings → Domains.

## Project structure

```
app/
  layout.tsx       Root layout, fonts, metadata
  page.tsx         Main composition
  globals.css     Design tokens, base styles
components/
  Nav.tsx          Sticky navigation
  Hero.tsx         Stadium hero (image-first, countdown only)
  Verse.tsx        John 17:21 (NASB)
  Mission.tsx      Mission statement
  JourneyArc.tsx   Scroll-tracked glowing arc
  About.tsx        "We are not" / "Why we exist"
  Values.tsx       Core values
  Creed.tsx        Nicene Creed (universal, not catholic)
  Speakers.tsx     Speaker grid
  FAQ.tsx          Accordion
  CTA.tsx          Register/Partner
  Contact.tsx      Form
  Footer.tsx       Footer
  SmoothScroll.tsx Lenis setup
public/
  stadium.jpg      AT&T Stadium hero image
```
