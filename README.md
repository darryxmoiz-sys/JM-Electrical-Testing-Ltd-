# JM Electrical & Testing Ltd — Next.js 14 Website

NICEIC registered electrician based in Arncott, Oxfordshire. Serving Oxfordshire & Buckinghamshire.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, trust bar, services preview, why choose us, featured projects, reviews, CTA |
| `/services` | Full breakdown of all 6 service categories |
| `/ev-kitchen` | EV charger installation (Hypervolt & Rolec) + kitchen electrical |
| `/testing` | Testing & inspection — EICR, safety certificates, landlord compliance |
| `/projects` | Projects gallery + areas covered |
| `/about` | About Jamie, company values, partners + reviews |
| `/contact` | Contact form, FAQ, Google Map |

## Design

- **Palette**: Navy (#0D1B2A), Electric Yellow (#F5C518), Steel Blue (#4A90B8), Slate (#A8B8CC)
- **Typography**: Plus Jakarta Sans (display), Inter (body), DM Mono (accent/labels)
- **Signature elements**: Yellow-accent glassmorphism cards, navy-deep grid overlay, TrustBar with shimmer badges, NICEIC callout blocks, landlord EICR legal callout

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- React Icons
- TypeScript

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What to customise

1. Replace emoji placeholders in `ProjectsSection.tsx` and `FeaturedProjects.tsx` with real photos
2. Update reviews in `ReviewsSection.tsx` / `ReviewsPreview.tsx` with real customer feedback
3. Connect the contact form in `ContactSection.tsx` to Formspree, EmailJS or your API route
4. Add company logo to `/public` and update `Navbar.tsx` / `Footer.tsx`
5. Replace Google Maps API key in `MapSection.tsx` with your own
6. Update social links in `Footer.tsx`
7. Add your real NICEIC membership number to `TrustBar.tsx` and `AboutSection.tsx`

## Build

```bash
npm run build
npm start
```
