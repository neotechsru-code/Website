# Tripti Weds Amit — Wedding Invitation Website

An elegant, editorial-style wedding website for Tripti & Amit (29 December 2026, Raipur, Chhattisgarh).

## Highlights

- Full-screen interactive envelope opening experience with wax seal and invitation card reveal
- Editorial hero with staggered typography reveal
- Family introduction, ceremony and reception sections with exact invitation details and Google Maps links
- Asymmetrical gallery with full-screen lightbox (keyboard + touch friendly)
- Scripture verse, dinner & celebration, and closing invitation sections
- Mobile-first responsive layout, reduced-motion support, warm ivory / champagne / gold palette
- Cormorant Garamond, Playfair Display, DM Sans and Great Vibes typography

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Building

```bash
npm run build   # outputs to dist/
npm run preview # serves the production build locally
```

## Structure

```
src/
  App.tsx              # app shell + envelope-to-site transition
  components/          # Envelope, Navigation, Hero, Family, Ceremony,
                       # Reception, Gallery, Lightbox, Verse, Dinner,
                       # Closing, Ornament
  hooks/useReveal.ts   # IntersectionObserver scroll reveals
  data/content.ts      # invitation content, image URLs, map links
  styles/              # base.css, sections.css, animations.css
```

Photography is served from Pexels (free license) via their image CDN.
