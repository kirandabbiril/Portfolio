# Kiran Dabbiril — Portfolio

A premium, dark-mode analytics portfolio built for Business Analyst / Data Analyst / Risk Analyst
roles. Built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and Recharts.

## Stack

- **Next.js 16** (App Router, static generation)
- **TypeScript**
- **Tailwind CSS v4** (CSS-first config — tokens live in `app/globals.css`)
- **Framer Motion** — scroll reveals, hover micro-interactions, page-load animation
- **Recharts** — the hero dashboard's line/bar/donut charts
- **react-countup** — animated KPI counters
- **lucide-react** — icon set (GitHub/LinkedIn are custom SVGs in `components/icons.tsx` since
  lucide-react v1 dropped brand icons)

No Anthropic/OpenAI keys, no chatbot, no backend — this is a fully static site. The only runtime
network call is a client-side fetch to GitHub's public REST API for the live GitHub Activity
section (no auth token required, subject to GitHub's public rate limit of 60 requests/hour/IP).

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Project structure

```
app/
  layout.tsx              Root layout — fonts, SEO metadata, JSON-LD schema
  page.tsx                Homepage — assembles all sections
  globals.css              Design tokens (colors, glass effect, grid bg) — edit palette here
  robots.ts / sitemap.ts   SEO routes
  projects/
    intellirisk/page.tsx   Full case study — IntelliRisk AI
    crashclarity/page.tsx  Full case study — CrashClarity

components/
  navbar.tsx               Sticky nav with smooth-scroll links + mobile menu
  footer.tsx
  icons.tsx                Custom GitHub/LinkedIn SVG icons
  animated-counter.tsx     CountUp wrapper used by KPIs
  ui/                      button.tsx, card.tsx — shadcn-style primitives
  case-study/shared.tsx    Reusable <CaseSection> and <MetricCard> for case study pages
  sections/                One file per homepage section (hero, about, projects, experience,
                            skills, github-activity, certifications, contact, kpi-strip)

lib/
  content.ts                ALL site copy lives here — edit this file to update anything
  utils.ts                  cn() class-merge helper
```

## Editing content

Everything text-based — your bio, experience, skills, project descriptions, case study content,
KPI numbers — lives in **`lib/content.ts`**. You should not need to touch component files to
update copy; just edit the exported objects/arrays in that one file.

To swap the résumé PDF, replace `public/resume/Kiran_Dabbiril_Resume.pdf` and keep the filename,
or update `profile.resumeUrl` in `lib/content.ts` if you rename it.

## Design tokens

Colors, the glassmorphism effect, and the background grid all live in `app/globals.css` as CSS
custom properties:

- `--background` — `#07111F` (base navy)
- `--card` — `rgba(255,255,255,0.06)` (glass card fill)
- `--accent` — `#4F7BFF`, `--accent-secondary` — `#7C5CFF`
- `--success` — `#2ECC71`, `--warning` — `#F4B400`

Tailwind utility classes reference these via the `@theme inline` block, so e.g. `text-accent`,
`bg-card`, `border-card-border` all work directly in JSX.

## Deploying

This is a standard Next.js app — deploys cleanly to **Vercel** (zero config), or any platform that
supports Next.js (Netlify, Railway, your own Node server via `npm run build && npm run start`).

```bash
npm run build   # production build — fully static, all routes prerendered
npm run start   # serve the production build locally to verify before deploying
```

### Before going live

1. Update `SITE_URL` in `app/layout.tsx` and the two URLs in `app/sitemap.ts` to your real domain.
2. Add a real Open Graph image at `public/og-image.png` (1200×630) — currently referenced but not
   included.
3. Double check `profile.githubUsername` in `lib/content.ts` matches your GitHub handle (used by
   the live GitHub Activity section's API calls).

## Notes on the build environment this was authored in

This project was scaffolded and verified (`tsc --noEmit`, `eslint`, `next build`, `next start`,
and a live `curl` check of all routes) in a sandboxed environment without access to
`fonts.googleapis.com`. The Inter font is wired through `next/font/google` as recommended by
Next.js — it will fetch and self-host automatically on your first `npm run build` once you have
normal internet access. If you ever see a font-fetch error in a similarly locked-down environment,
temporarily swap the `Inter` import in `app/layout.tsx` for a system font stack to test the rest
of the app, as was done here.
