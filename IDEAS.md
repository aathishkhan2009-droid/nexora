# NEXORA — Ideas & Roadmap

Everything planned for the site in one place: what's already live, what's next
on the parity work, and the longer-term ideas for animated wallpapers, sections
and growth.

## Already built

- Dark cinematic theme, glass header, AI-free browsing, no accounts or payments.
- Sections: Regular, Live, Double, Matching, Duo, Desktop, Profile pictures,
  Pets, Community, 3D Spatial, All wallpapers.
- Wallpaper detail pages with preview, size picker and direct download.
- Designer profiles, search page, tag filters and sorting.
- AI Upscale and AI Expand tool pages with before/after examples.
- Premium glass search bar: 640px desktop pill, 20px backdrop blur, blue and
  violet focus glow, matched mobile drawer field.
- Phone-first responsive layout, PWA manifest and service worker.

## Next up — visual parity pass

Agreed gaps against the reference layout. Nothing here is started yet.

1. **Header** — mobile header action row (search, menu, newsletter) matching the
   reference spacing.
2. **Tiles** — wallpaper captions under each tile (title, resolution, author)
   and removal of the tag chips drawn on top of the artwork.
3. **Listing pages** — breadcrumbs in the page header card, so a visitor can go
   Home → Section → Wallpaper.
4. **Home hero** — four-phone hero composition with a blurred backdrop, a pill
   CTA and pagination dots.
5. **Section naming** — `/hot` still titled "Regular Wallpapers"; rename for
   clarity and keep the nav label consistent.
6. **Detail page** — move the download CTA above the long preview so it is
   reachable without scrolling on a phone.
7. **Tag pool** — currently capped at 14 tags per section; raise the cap so
   every real tag is browsable.
8. **Missing routes** — `/about`, `/contacts`, `/terms-of-use`, `/privacy`,
   `/copyright-complaint`, `/submit`, `/become-a-designer`, `/promote`,
   `/iphone-wallpapers`, `/android-wallpapers`, `/football-wallpapers`,
   `/wallpapers/depth-effect`.

## Wallpaper animation

The live-wallpaper idea deserves its own push, since that is what the site is
named around.

- **Short looping clips** — 3–6 second seamless loops (rain on neon, drifting
  particles, slow parallax on the depth scenes), exported as MP4 and WebM with a
  still poster frame for slow connections.
- **Battery-aware playback** — play only when the tile is in view, pause in
  background tabs, and fall back to the still frame on `prefers-reduced-motion`.
- **Depth parallax on the lock screen** — a layered PNG (subject + background)
  so the depth-effect pieces can shift as the phone tilts.
- **Animated preview on hover** — desktop tiles play the loop on hover, phones
  play it on tap-and-hold, so the grid stays light.
- **Live pack downloads** — a zip per live wallpaper with the loop, the poster
  frame and a short how-to-set-it-up note for iPhone and Android.
- **Animated preview generator** — a small script that takes a still plus a
  motion preset (drift, bloom, rain, parallax) and renders the loop, so new
  pieces don't need hand animation.

## Sections worth adding

- **Football / sports wallpapers** — silhouette and stadium pieces, no club
  badges or licensed marks.
- **iPhone and Android hubs** — crop-focused landing pages that answer "which
  size do I need".
- **Seasonal drops** — a small collection that rotates (winter, holidays, summer).
- **Color collections** — browse by dominant color, which is how people actually
  pick a wallpaper.

## Community & growth

- **Submit a wallpaper** — upload form with a review queue, a credit line and a
  clear "original work only" checkbox.
- **Become a designer** — a profile application with portfolio links, plus a
  creator page that lists downloads per piece.
- **Newsletter** — weekly drop email (the footer already has the form) with the
  five best new pieces.
- **Collections** — save wallpapers into a named set and share the link, no
  account needed: the set lives in the URL.
- **Related tags everywhere** — every detail page links to the tags that share
  its palette, not just its category.

## Quality bar

- Every route renders and every download works on a real phone.
- No broken images, no fake buttons, no dead links.
- Lighthouse: performance and accessibility above 90 on mobile.
- All artwork original — no licensed brands, clubs or characters.
