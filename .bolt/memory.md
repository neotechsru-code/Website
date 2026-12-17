# Project memory

## Product intent & audience

- Single-page wedding website for **Tripti & Amit** (framework: Vite + React + Tailwind + lucide-react).
- Guests/family audience; site must feel like a premium European wedding studio commission — editorial magazine aesthetic, refined and timeless.
- Content accuracy is strict: only supplied facts. Ceremony Mon 29 Dec 2026, 4:00 PM, St. Paul's Cathedral (CNI), Civil Lines, Raipur; reception same day at Wow Farm, Bhatagaon, Raipur (no reception time supplied). Bible verse 1 Cor 13:13. No invented phones, RSVPs, timings, family members, or stories.

## Brand personality & voice

- Elegant, romantic, understated, editorial. Formal invitation wording ("With love and blessings, Families of Tripti & Amit").
- Avoid: cartoon visuals, excessive religious decoration, generic AI aesthetic, maroon-dominant theme, unnecessary animations.

## Visual design & UX direction

- Palette: ivory/champagne dominant; gold only in fine lines, seals, accents; sage & dusty rose live in photography.
- Typography: Cormorant serif for names/headings; script gold ampersand as a signature motif ("T & A" monogram in nav and wax seal).
- Structure: envelope-opening intro (3D flap, card lift, cinematic dissolve into site, runs once, touch + reduced-motion aware) → hero → families → ceremony/reception → gallery → verse → dinner → closing invitation.
- Gallery: asymmetrical editorial grid (tall/wide/square crops), full-screen lightbox with arrows, Escape/arrow keys.
- Nav: "T & A" monogram, transparent over hero, gains warm ivory background on scroll; full-screen mobile menu.
- Images: real license-free photography (Pexels) chosen as cohesive art-directed set — AI generation unavailable on this plan (disclosed to user). Do not fabricate portraits of the couple.
- QA checklist habit: verify envelope flow, all nav links, lightbox, Google Maps location links, mobile menu, no horizontal overflow, no console errors, responsive type, reduced-motion support, mobile + desktop widths. Build + typecheck before declaring done.

## Decisions, constraints & rationale

- Modular React: `src/styles/` CSS modules, section components, envelope experience orchestrated in App shell — no single mega-component (per user's architecture requirements).
- Pexels photography replaces the originally requested AI-generated `assets/images/*.webp` set; images are live in final positions, no placeholders. Keep disclosing this limitation honestly.
- No reception timing invented; ceremony/reception buttons open Google Maps for the two venues.
- See `.bolt/prompt` for standing global instructions (JSX/Tailwind defaults, `@/` alias, lucide for logos, package restraint).

## Open questions & assumptions

- User may still want generated/real personal photos swapped in later — flag that Pexels imagery is stand-in editorial art direction.
- Reception end time and any additional events remain intentionally absent; ask before adding.
- ZIP delivery format requested — confirm whether project export suffices in this environment.