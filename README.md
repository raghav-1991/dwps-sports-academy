# Delhi World Public School — Sports Academy

A premium, 12-page marketing website for the DWPS Sports Academy. Built with React,
Vite, React Router, Tailwind CSS and Framer Motion. Information-only and
CMS-friendly: there are no logins, dashboards or databases — every piece of
editable content lives in a single data file.

**Design language:** athletic "pitch / field-lines" motif, deep pitch green
(`#006335`) on white, with a bright volt-lime accent and achievement gold. Fonts:
Archivo (display), Inter (body), Space Mono (data/labels).

---

## Quick start

Requires Node.js 18+.

```bash
npm install     # install dependencies
npm run dev     # start the dev server (http://localhost:5173)
npm run build   # production build → dist/
npm run preview # preview the production build locally
```

---

## The 12 pages

| Route            | Page              | Notes                                              |
|------------------|-------------------|----------------------------------------------------|
| `/`              | Home              | All 8 signature interactive components              |
| `/about`         | About Us          | Vision, mission, philosophy, safety                 |
| `/sports`        | Sports Programs   | Overview of all four sports                          |
| `/sports/:slug`  | Individual Sport  | `football`, `cricket`, `basketball`, `fitness`      |
| `/coaches`       | Coaching Team     | Profiles for all coaches                            |
| `/timings`       | Batch Timings     | Responsive schedule table                           |
| `/facilities`    | Facilities        | Infrastructure showcase                             |
| `/gallery`       | Gallery           | Category-filterable with lightbox                   |
| `/achievements`  | Achievements      | Titles, medals, milestones                          |
| `/news`          | News & Events     | Camps, tournaments, holiday batches                 |
| `/faqs`          | FAQs              | Grouped accordion                                   |
| `/contact`       | Contact Us        | Google Maps embed, enquiry form, WhatsApp           |

Any unknown route renders a styled 404 page.

---

## Editing content (the "CMS" layer)

**`src/data/academy.js` is the single source of truth.** Almost all text on the
site — contact details, sports, coaches, timings, facilities, gallery items,
achievements, news, testimonials and FAQs — is defined there as plain JavaScript
objects and arrays. Edit that one file and every page updates automatically.

Key exports:

- `SITE` — name, phone, WhatsApp number, email, address, map query, social links.
- `STATS` — the headline numbers (athletes, coaches, titles, years).
- `SPORTS` — each sport's slug, overview, age groups, methodology and highlights.
- `TIMINGS`, `COACHES`, `FACILITIES`, `GALLERY`, `ACHIEVEMENTS`, `NEWS`,
  `TESTIMONIALS`, `FAQS`, `JOURNEY` — the list-driven sections.

To change the phone or WhatsApp number site-wide, edit `SITE.phone` /
`SITE.whatsapp`. To add a coach, append an object to `COACHES`. To add a gallery
photo category, extend `GALLERY_CATEGORIES` and tag items with it.

### Swapping in real photos

Images are currently rendered by `src/components/ui/ImageTile.jsx`, an on-brand
gradient placeholder, so the site ships fully self-contained. To use real
photography, drop files into `public/` (e.g. `public/img/`) and replace
`<ImageTile .../>` usages with a standard `<img src="/img/your-photo.jpg" .../>`,
or edit `ImageTile` to render an `<img>` when a `src` prop is provided. No layout
changes are needed elsewhere.

---

## Project structure

```
src/
  data/academy.js          ← edit this to change site content
  components/
    layout/                Navbar, Footer, PageHero, ScrollToTop
    motion/Parallax.jsx    scroll parallax + reveal helpers
    ui/                    Button, SectionHeading, BorderBeam, ImageTile,
                           Enquiry (modal + context), WhatsAppFloat, icons
    showcase/              the 8 signature components (Coverflow, Orbiting
                           globe, Phone mockup, Card-fan, Marquee-along-path,
                           How-it-works, Kinetic grid, Border-beam)
  pages/                   the 12 page components + NotFound
  App.jsx                  routes + providers
  index.css                Tailwind layers + design-system utilities
tailwind.config.js         color tokens, fonts, keyframes
```

## Signature interactive components

Coverflow carousel · Orbiting circles with globe · Phone mockups · Card-fan
carousel · Marquee along an SVG path · How-it-works stepper · Kinetic grid ·
Border-beam panels. Every major section uses scroll-linked parallax, and all
motion respects `prefers-reduced-motion`.

## Integrations

- **WhatsApp** — floating button plus contextual "Enquire" actions that deep-link
  to `wa.me` with a prefilled message (`waLink()` in `academy.js`).
- **Google Maps** — embedded on the Contact page via `SITE.mapQuery`.
- **Enquiry form** — a global modal (`EnquiryProvider`) any button can open; on
  submit it hands off to WhatsApp. Wire it to your form backend/email as needed.
- **SEO** — title, description, Open Graph and theme-color tags in `index.html`.

## Tech stack

React 18 · Vite 5 · React Router 6 · Tailwind CSS 3 · Framer Motion 11 ·
lucide-react.
