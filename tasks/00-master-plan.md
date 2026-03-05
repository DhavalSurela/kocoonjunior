# Kocoon Junior Website Redesign — Master Plan

## Overview
Redesign of [kocoonjunior.com](https://www.kocoonjunior.com) — a child development center in Ahmedabad. Built with **Next.js 14 (App Router) + Tailwind CSS v3**, statically exported for cPanel hosting.

## Task Execution Order

> [!IMPORTANT]
> Tasks must be executed in order. Each task builds on the previous one.

| # | Task File | Description | Depends On |
|---|-----------|-------------|------------|
| 1 | `01-project-setup.md` | Init Next.js, Tailwind, fonts, folder structure | — |
| 2 | `02-design-system-and-components.md` | Tailwind config, all reusable UI/layout components | Task 1 |
| 3 | `03-home-page.md` | Home page with all sections | Tasks 1–2 |
| 4 | `04-about-and-services.md` | About, Services hub, 12 service detail pages | Tasks 1–2 |
| 5 | `05-faq-branches-supporting.md` | FAQ, 3 branch/contact pages, Students, Feedback, Blog | Tasks 1–2 |
| 6 | `06-seo-and-schema.md` | Meta tags, JSON-LD schema, sitemap, robots.txt | Tasks 1–5 |
| 7 | `07-bilingual-support.md` | English/Hindi language toggle, translation files | Tasks 1–5 |
| 8 | `08-chatbot-and-forms.md` | WhatsApp widget, contact forms, spam protection | Tasks 1–2 |
| 9 | `09-verification-and-deploy.md` | Build, test, performance audit, deployment docs | Tasks 1–8 |

## Key Constraints
- **URL Preservation**: All existing URLs must be preserved exactly (see each task for specifics)
- **Static Export**: `output: 'export'` in `next.config.js` — no server-side features (no API routes, no `getServerSideProps`)
- **Design Reference**: Inspired by [butterflylearnings.com](https://www.butterflylearnings.com) — modern, friendly, professional
- **Target Performance**: PageSpeed Mobile ≥ 90, Desktop ≥ 95

## Brand Details
- **Business**: Kocoon Junior — Child Development Center
- **Phone**: +91 7600181034
- **Locations**: South Bopal, Shela, Sanand (Ahmedabad)
- **Google Rating**: 5.0 stars, 2000+ parents served
