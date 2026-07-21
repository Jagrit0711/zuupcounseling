# Zuup Counseling — counseling.zuup.dev

Free-first study abroad guidance and startup mentorship, by [Zuup](https://zuup.dev) (teen-led NPO, a Zylon Labs initiative).

## The redesign: "The Departure Board"

Study abroad is literally about leaving, and the founder's story is literally about a form and a deadline. The visual system is built from the artifacts of that world:

- **Boarding pass** hero card — the free call as a ticket out (`FARE: ₹0`)
- **Interactive departure board** — 78+ full-ride universities and programs, searchable and filterable by region and aid type. Built to be screenshotted and shared.
- **Aid notice** — the founder's 91% NYU outcome presented as the document it was, `CSS PROFILE: LATE` included.

Type: **Fraunces** (display) · **Inter** (body) · **IBM Plex Mono** (data, labels, stamps).
Color: warm near-black ink, bone text, Zuup rose, split-flap amber (reserved for the board).

Accessibility floor: skip link, visible focus rings, semantic landmarks, `aria-pressed` filters, `aria-live` route count, `prefers-reduced-motion` respected throughout.

## Stack

Vite 7 · React 19 · TanStack Router · Tailwind CSS v4 · shadcn/ui (Radix) · lucide-react

## Scripts

```bash
npm install
npm run dev            # local dev server
npm run build          # production build → dist/
npm run build:preview  # single self-contained HTML demo → preview-dist/index.html
npm run typecheck      # tsc --noEmit
```

## Structure

```
src/
  data/fullRides.ts     # departure board data: 78 routes, tagged by region + aid kind
  hooks/use-in-view.ts  # first-view trigger for the board flip-in
  components/SiteNav.tsx
  routes/               # index (home), mission, privacy
  styles.css            # design tokens + utilities (pass, board, stamp, strike)
public/og.png           # generated social card (1200×630)
```

## Content notes

Aid figures in `fullRides.ts` reflect each institution's published policies and should be re-verified each admissions cycle before students plan around them.
