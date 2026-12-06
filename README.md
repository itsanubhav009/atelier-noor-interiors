# Atelier Noor

**A bilingual website for interior design studios in Dubai and London: English and Arabic with a full right-to-left layout, a before/after slider, scroll-driven image reveals and a six-step consultation form.**

**Live:** https://atelier-noor-interiors.vercel.app ([English](https://atelier-noor-interiors.vercel.app/en) · [العربية](https://atelier-noor-interiors.vercel.app/ar)) · **Admin:** https://atelier-noor-interiors.vercel.app/en/admin

![Atelier Noor: interior design website](screenshots/cover.png)

## What it does

- **One tap switches English ↔ Arabic** and mirrors the whole layout: `dir="rtl"`, logical spacing, flipped arrows and carousels, IBM Plex Sans Arabic with Arabic line height. Every page and string is translated with next-intl.
- **Before/after slider (signature):** the concept drawing against the finished room, with keyboard and drag support, mirrored in Arabic.
- **Editorial portfolio:** projects filterable by residential, commercial and hospitality, with the filter kept in the URL, in an asymmetric grid with scroll-driven clip-path reveals (GSAP ScrollTrigger) and Lenis smooth scrolling on desktop.
- **Project pages:** story, approach, facts, material-palette swatches, an Embla gallery with a full-screen lightbox, and a link to the next project.
- **Six-step consultation:** space type, size (m² or sq ft), budget (AED, £ or US$ by region), timeline, optional photo upload (downscaled in the browser) and details with a WhatsApp opt-in. Validation, focus management and a honeypot are built in.
- **Admin:** every enquiry with status, photos and CSV export.
- **Honest sample studio:** no reviews, logos or awards. There's a Google reviews widget in its not-connected state, and the site is noindex because the business is sample content.

## Screens

| | |
|---|---|
| ![Home](screenshots/desktop-home.png) | ![Arabic home, right to left](screenshots/desktop-home-ar.png) |
| ![Before and after](screenshots/desktop-before-after.png) | ![Projects](screenshots/desktop-projects.png) |

| Mobile: Arabic home | Mobile: consultation | Mobile: photo step |
|---|---|---|
| ![Arabic home on mobile](screenshots/mobile-home-ar.png) | ![Consultation step](screenshots/mobile-consultation.png) | ![Photo upload step](screenshots/mobile-consultation-photos.png) |

Walkthrough video (mobile): [`screenshots/walkthrough.webm`](screenshots/walkthrough.webm) · [MP4](screenshots/walkthrough.mp4)

## Stack

- **Framework:** Next.js 16 (App Router, Cache Components, `next/root-params`), React 19, TypeScript (strict)
- **i18n:** next-intl with `[locale]` routing (`/en`, `/ar`) via `proxy.ts`
- **Styling and motion:** custom Tailwind CSS v4 with no component library; Motion, GSAP ScrollTrigger and Lenis (loaded after first paint, off for reduced motion)
- **UI:** react-compare-slider, Embla Carousel, yet-another-react-lightbox
- **Type:** Cormorant Garamond, Inter and IBM Plex Sans Arabic via `next/font`; images via `next/image`
- **Tooling:** zod, Resend (email adapter), Playwright, ESLint, Vercel

## Architecture

Each locale is its own root layout (`app/[locale]/layout.tsx`), so `<html lang dir>` is correct on first paint. `next/root-params` lets every Server Component read the locale without prop drilling. All pages are prerendered for both languages. Project data is bilingual typed content (`src/lib/projects.ts`). UI strings live in `messages/en.json` and `messages/ar.json`, which have identical keys. Motion is a single client component that lazy-loads GSAP and Lenis after hydration and binds reveals to `data-reveal` attributes. The consultation form saves to the visitor's browser, so it appears in `/admin`, and posts to `/api/enquiries`. That route validates with zod, rate-limits, and emails the studio through Resend when keys are set.

```mermaid
flowchart LR
  V[Visitor] -->|/en or /ar| P[proxy.ts · next-intl]
  P --> L["[locale] root layout<br/>lang + dir"]
  L --> Pages[Home · Projects · Project · Services · Studio · Contact]
  Pages --> Data[(Bilingual project data<br/>+ messages/en, ar)]
  Pages --> M[Motion: GSAP + Lenis<br/>lazy, reduced-motion aware]
  V --> F[Consultation form] --> S[(Browser store)] --> A[/admin enquiries/]
  F -->|POST| API[/api/enquiries · zod + rate limit/]
  API -->|RESEND_*| R[Studio email]
  API -->|no keys| D[Demo mode]
```

## Run it

```bash
pnpm install
pnpm dev                       # http://localhost:3000 → /en
pnpm lint && pnpm typecheck && pnpm build
pnpm start --port 3300 &
pnpm test:e2e                  # Playwright, against :3300
BASE_URL=https://atelier-noor-interiors.vercel.app pnpm test:e2e
BASE_URL=https://atelier-noor-interiors.vercel.app pnpm shots
```

## Environment variables

Nothing is required. See `.env.example`.

| Variable | Turns on |
|---|---|
| `RESEND_API_KEY`, `RESEND_FROM`, `STUDIO_EMAIL` | Emails each consultation enquiry to the studio |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata |

## Lighthouse

Mobile, measured on the live site with Lighthouse 13.7.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/en` home | 98 | 100 | 100 | 100 | 2.0 s | 0 |
| `/ar` home (RTL) | 99 | 100 | 100 | 100 | 1.7 s | 0 |
| `/en/projects` | 98 | 100 | 100 | 100 | 2.2 s | 0 |
| `/en/projects/palm-jumeirah-villa` | 99 | 100 | 100 | 100 | 1.7 s | 0 |
| `/en/consultation` | 100 | 100 | 100 | 100 | 1.1 s | 0 |

Measured 6 December 2026.

SEO note: Atelier Noor is a sample business, so every page is `noindex` for all search engines and can never rank as a real studio. Only the Internet Archive's crawler is allowed, which is why Lighthouse's crawlability check passes.

## Image credits

All photographs are from Pexels contributors under the Pexels licence. The "drawing" side of each before/after is generated from the finished photo with an edge-detection filter.

| Image | Photographer |
|---|---|
| palm-living | [shaza jocarlos](https://www.pexels.com/photo/modern-living-room-interior-with-cozy-decor-39733025/) |
| palm-lounge | [Cemrecan Yurtman](https://www.pexels.com/photo/cozy-minimalist-interior-with-beige-sofa-30243611/) |
| palm-kitchen | [Ahmed Khaled](https://www.pexels.com/photo/interior-design-of-kitchen-20036481/) |
| palm-bedroom | [Alley Chien](https://www.pexels.com/photo/cozy-modern-bedroom-interior-with-soft-lighting-35747339/) |
| palm-marble | [Rana Matloob Hussain](https://www.pexels.com/photo/modern-luxury-kitchen-interior-design-with-marble-35189706/) |
| marylebone-living | [Hello Pipcke](https://www.pexels.com/photo/interior-design-of-living-room-20285350/) |
| marylebone-bedroom | [dada _design](https://www.pexels.com/photo/a-cozy-bedroom-12277956/) |
| marylebone-alcove | [Ksenia Chernaya](https://www.pexels.com/photo/minimalistic-interior-design-6615806/) |
| marylebone-detail | [Max Vakhtbovych](https://www.pexels.com/photo/stylish-interior-of-bedroom-in-modern-apartment-6636262/) |
| seef-lounge | [Quang Nguyen Vinh](https://www.pexels.com/photo/interior-of-a-modern-room-in-a-luxury-hotel-26729545/) |
| seef-library | [Musa Ortaç](https://www.pexels.com/photo/elegant-luxury-hotel-lobby-with-warm-ambiance-31080809/) |
| seef-wall | [Szymon Shields](https://www.pexels.com/photo/modern-luxury-hotel-lobby-in-tokyo-japan-29870243/) |
| harbour-lobby | [eran design](https://www.pexels.com/photo/modern-and-elegant-luxury-hotel-lobby-design-35215413/) |
| ember-dining | [Mustafa Fatemi](https://www.pexels.com/photo/elegant-restaurant-interior-with-chandelier-lighting-39472550/) |
| ember-bar | [Sylwester Ficek](https://www.pexels.com/photo/modern-restaurant-interior-with-warm-lighting-37737840/) |
| difc-atrium | [Josh Hild](https://www.pexels.com/photo/elegant-modern-office-atrium-with-wood-panels-36684788/) |
| difc-reception | [Rana Matloob Hussain](https://www.pexels.com/photo/modern-reception-area-in-office-interior-design-34823913/) |
| difc-office | [achraf borkadi](https://www.pexels.com/photo/interior-design-in-modern-office-19893586/) |

Atelier Noor, its projects, team, fees and contact details are sample content. Photos show interiors only; no staff are pictured.

---

Built by Boolean Works — [booleanworks.com](https://booleanworks.com) — available for projects like this.
