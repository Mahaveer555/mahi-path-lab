# Kota Sonography Centre & Mahi Path Lab — Unified Diagnostic Website

A modern, responsive, multi-page React + TypeScript + Tailwind CSS healthcare website presenting **Kota Sonography Centre** and **Mahi Path Lab** together under one unified patient portal while keeping each brand's ownership, address, contact channels, timings, doctors, and services independently configurable.

## Setup & Local Development

```bash
npm install
npm run dev
```

Build for production and preview locally:

```bash
npm run build
npm run preview
```

Lint check:

```bash
npm run lint
```

## Central Business Configuration

All editable, brand-separated placeholders live in [`src/config/siteConfig.ts`](./src/config/siteConfig.ts). Replace placeholder values and flip `confirmed: true` only when verified facts are supplied:

- **Production Domain (`VITE_SITE_URL`)** — update `.env` (see `.env.example`), `public/sitemap.xml`, and `public/robots.txt`.
- **Kota Sonography Centre** (`SITE_CONFIG.brands.sonography`): legal/ownership note, street address, phone, WhatsApp number, email, opening hours, Google Maps embed & directions URL, social links, logo path.
- **Mahi Path Lab** (`SITE_CONFIG.brands.pathology`): legal/ownership note, street address, phone, WhatsApp number, email, opening hours, Google Maps embed & directions URL, social links, logo path, and `homeCollection` availability flag.
- **Confirmed Services**: `sonographyCategories` and `pathologyCategories` currently act as indicative reference categories (`confirmed: false`). Update lists, pricing/timing details only once confirmed.
- **Team Profiles**: `teamMembers` currently shows role placeholders (`confirmed: false`). Add verified names, qualifications, medical registration numbers, experience notes, and real portraits.
- **Patient Testimonials**: `testimonials` is intentionally empty (`[]`). Add only genuine, permissioned patient feedback.
- **Official Photography**: Replace illustrative local photographs inside `public/images/` and flip `SITE_CONFIG.isActualCentrePhoto` to `true` once actual centre photographs are ready.

## Routes Implemented

| Route | Page |
| --- | --- |
| `/` | Home Page |
| `/about` | About Us |
| `/sonography` | Sonography Services (Kota Sonography Centre) |
| `/pathology` | Pathology & Lab Tests (Mahi Path Lab) |
| `/facilities` | Facilities & Equipment |
| `/team` | Our Team |
| `/gallery` | Gallery with Keyboard Lightbox |
| `/contact` | Contact Us & Validated Enquiry Form |
| `/appointment` | Book Appointment Request Preview |
| `*` | Custom 404 Page |

## Important Honesty Notes

- No backend booking storage or server submission API is implemented; enquiry and appointment forms perform full client-side validation and generate a shareable/printable summary clearly marked unconfirmed until the centre responds.
- `Call Now` and `WhatsApp` buttons automatically dial `tel:` or open `https://wa.me/...` once verified numbers are set in `src/config/siteConfig.ts`; until then they display a clear verification modal directing users to the enquiry forms.
- All local photographs in `public/images/` are royalty-free illustrative healthcare photographs sourced from Pexels and visually verified — never presented as actual centre photographs until replaced.
