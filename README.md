# Montage Deer Valley — Website Proposal

A complete, commercial-grade static website for **Montage Deer Valley** (9100 Marsac Ave, Park City, UT 84060), prepared as an independent design proposal by **KERIFEM DIGITAL VENTURES**.

> **Disclaimer:** This is an independent concept. It has not been commissioned, reviewed or endorsed by Montage Deer Valley or its operators. All business facts are sourced from the property's public Google Maps listing.

---

## 1. Verified business information

All content is stored in a single source of truth: [`src/data/business.ts`](src/data/business.ts).

| Field | Value |
| --- | --- |
| Business name | Montage Deer Valley |
| Category | 5-star hotel (resort) |
| Industry | Hospitality — luxury ski resort |
| Address | 9100 Marsac Ave, Park City, UT 84060, USA |
| Plus code | JF8Q+C5 Park City, Utah |
| Coordinates | 40.6160648, −111.5120823 |
| Telephone | (435) 604-1300 → `tel:+14356041300` |
| Official website | https://www.montage.com/deervalley/ |
| Google rating | 4.7 ★ from 1,761 reviews |
| Check-in / Check-out | 4:00 PM / 12:00 PM |
| Listing description | "This high-end, American craftsman-style ski-in/ski-out resort is 3.8 miles from the center of Park City and 36.2 miles from Downtown Salt Lake City." |
| Directory | Food & Drink 7 · Shopping 1 · Health & Beauty 1 · Other 1 |
| Venues listed | Apex, Daly's Pub & Rec, Yama Sushi, Spa Montage Deer Valley |
| Amenities (20) | Free Wi-Fi, paid breakfast, parking, accessible, indoor & outdoor pool, air-conditioned, laundry, business centre, pet-friendly, room service, kid-friendly, restaurant, kitchens in some rooms, airport shuttle, hot tub, spa, fitness centre, golf course, bar, smoke-free |
| Owner post | "Long Weekends in the Snow" (Nov 24, 2026) |

Nothing beyond this listing has been invented — no prices, reviews, staff, history, certifications or awards.

## 2. Information architecture

| Route | Page | Purpose |
| --- | --- | --- |
| `#/` | Home | Hero, verified fact strip, highlights, stay teaser, owner post, directory preview, CTA |
| `#/resort` | The Resort | About, fact rail, 20-amenity grid, photo mosaic |
| `#/stay` | Stay | Accommodation facts, room options from listing rate cards, arrival/departure, booking routes |
| `#/dining` | Dining & Spa | Directory counts, venue cards with ratings/hours, spa feature, reservations band |
| `#/experiences` | Experiences | Ski-in/ski-out, wellness facilities, seasonal owner post |
| `#/location` | Location | Address, plus code, coordinates, embedded map, directions, distances |
| `#/enquire` | Enquire | Direct-contact channels + honest frontend-only enquiry composer |
| `*` | 404 | Recovery page |

**Customer journey:** discover (home) → evaluate (resort, stay, dining, experiences) → locate (location) → act (call / official website / prepare an enquiry).

## 3. Design system

- **Typography:** Cormorant Garamond (display) + Inter (UI/body), self-hosted via Fontsource — excellent rendering with no third-party font CDN.
- **Colour:** alpine craftsman palette — ink `#12211b`, pine `#1b3a2f`, moss `#3e6b57`, bone `#faf7ef`, cream `#f3ede1`, copper `#a85d34`, ember `#c97c3f`.
- **Hierarchy & spacing:** clamp-based fluid display type, generous section rhythm, editorial two-column layouts, hairline dividers.
- **Motion:** purposeful fade/rise reveals, hero scale-in, hover transitions — all disabled under `prefers-reduced-motion`.
- **Imagery:** 10 optimised WebP photographs (1.8 MB total) of the actual property, served from `public/images/`.

## 4. Tech stack

- React 19 + TypeScript (strict) + Vite 7
- Tailwind CSS 4 (design tokens in `src/index.css`)
- Motion (`motion/react`) for transitions
- Lucide React icons
- React Router 7 (HashRouter — works on any static host without rewrite rules)
- Vitest + Testing Library for unit/interaction tests

## 5. Commands

```bash
npm install          # install dependencies
npm run dev          # local dev server
npm run lint         # ESLint
npx tsc -b           # TypeScript project build (typecheck)
npm run test         # unit & interaction tests
npm run verify:links # route/asset/contact-link verification
npm run build        # typecheck + production build → dist/
npm run preview      # serve the production build locally
```

## 6. Deployment (GitHub Pages)

The repository ships with [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Push to the `arena/ee34f188-montage-deer-valley` branch (or run the workflow manually).
2. CI runs lint → typecheck → tests → link verification → production build.
3. The `dist/` artifact is published to **GitHub Pages**.

Live URL: `https://femzykentltd.github.io/Montage-Deer-Valley/`

The build uses a relative base (`base: './'` in `vite.config.ts`) and hash routing, so the same `dist/` also deploys unchanged to Netlify or Vercel if needed. No backend, database, authentication or paid APIs are used anywhere in this project.

## 7. Project structure

```
├── public/
│   ├── favicon.svg          # original mountain monogram
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/*.webp        # optimised property photography
├── scripts/
│   └── verify-links.mjs     # static link & asset verification
├── src/
│   ├── components/          # Header, Footer, PageHero, Reveal, CTALink, AmenityGrid…
│   ├── data/business.ts     # ← all verified facts, single source of truth
│   ├── pages/               # Home, Resort, Stay, Dining, Experiences, Location, Enquire, 404
│   ├── test/                # jsdom setup
│   ├── App.tsx              # routes
│   ├── index.css            # Tailwind 4 theme tokens
│   └── main.tsx
├── .github/workflows/deploy.yml
├── index.html               # metadata, OG tags, canonical
└── vite.config.ts
```

## 8. Honest enquiry mechanism

The enquiry form performs **client-side validation only**, then composes the visitor's message in the browser. The visitor copies it and sends it via the verified telephone number or the property's official website. The interface explicitly states that nothing is transmitted or stored, and it never displays a false submission confirmation.

## 9. Accessibility

- Semantic landmarks, skip-to-content link, labelled form controls, `aria-invalid`/`aria-describedby` error wiring
- Keyboard-operable mobile menu (Escape closes, focus-visible outlines site-wide)
- Colour contrast checked against WCAG AA for body text
- Full `prefers-reduced-motion` support

## 10. Photo credits

Photography gathered from public sources for this proposal: the Google Maps listing photographs, montage.com, Travel Weekly / IcePortal, Forbes Travel Guide, Rocky Mountain Getaways, Visit Park City and Travel + Leisure. All images remain the property of their respective owners and are used here for proposal purposes only.

## 11. Known limitations

- Hash-based routing means `sitemap.xml` entries carry `#/…` fragments; some crawlers ignore fragments. A server-side render pass would be required for full SEO.
- No booking engine, payments, backend or database — by design (architectural restriction).
- Listing hours/ratings are point-in-time (verified 13 December 2026) and can drift; the site advises calling to confirm.
- The Google Maps embed requires end-user network access to `google.com`.

---

Prepared by **KERIFEM DIGITAL VENTURES** · December 2026
