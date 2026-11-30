# NEXORA

A dark, cinematic wallpaper site for phones and desktops. Every wallpaper is
free, downloads on-site, and is cut for the screens people actually use.

Live preview: https://nexora-d42gxc-preview.freebuff.site

## What's inside

- **Wallpaper catalogue** — phone, live, double, matching, duo, desktop, profile
  pictures, pets, community and 3D spatial sections, each with tag filters and
  sorting.
- **Wallpaper detail pages** — full preview, size picker, direct download,
  designer credit and related pieces.
- **Search** — glass search bar in the header with live results, plus a search
  page with filters.
- **Designer pages** — profile, downloads and everything they've published.
- **AI tool pages** — AI Upscale and AI Expand, with before/after examples.
- **Original artwork** — all visuals are generated gradients or original
  photography-style renders shipped in `public/assets/wallpapers`.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 3 with custom theme tokens (`tailwind.config.ts`)
- Framer Motion for transitions
- lucide-react icons
- Deployed on Cloudflare Workers via `@opennextjs/cloudflare`

## Running locally

```bash
npm install
npm run dev      # http://localhost:3001
npm run build    # production build
```

## Project layout

```
app/                 routes (home, sections, wallpaper, designer, search, AI tools)
components/nexora/   header/footer chrome, gallery, tiles, hero, rail, sections
lib/catalog.ts       wallpaper data, sections, designers, search + sort helpers
public/assets/       wallpaper artwork and icons
```

## Notes

- No accounts, payments or ads. Nothing is gated.
- Every download button produces a real file from the catalogue.
- The site is phone-first; every page, filter and download works on mobile.
