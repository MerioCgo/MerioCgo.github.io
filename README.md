# AKIRA'S HOUSE

A cinematic, immersive personal home on the web — not a portfolio, a place.

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS (custom navy/glow design tokens)
- Framer Motion — component-level interactions (hover, modals, reveals)
- GSAP + ScrollTrigger — scroll-driven cinematic effects (hero parallax)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Folder structure

```
src/
  app/
    layout.tsx        Root layout, fonts, navbar, cursor glow
    page.tsx           Assembles all sections in order
    globals.css         Design tokens, glass utility, scrollbar, a11y
    secret/page.tsx      Hidden "Secret Room" route
  components/
    layout/             Navbar, Footer, StarField, CursorGlow
    sections/            One component per page section (Hero, About, ...)
    ui/                  Reusable primitives (GlassCard, MagneticButton, ...)
  data/                  Typed dummy content per section — swap freely
  hooks/                 gsapSetup (ScrollTrigger registration)
  types/                 Shared TypeScript interfaces
```

## Easter egg

Click the "AKIRA." logo in the navbar five times to unlock the Secret Room.

## Notes

- All content in `src/data/*.ts` is placeholder — replace with real photos,
  stories, and links whenever you're ready.
- Motion respects `prefers-reduced-motion`; focus states are visible for
  keyboard users throughout.
