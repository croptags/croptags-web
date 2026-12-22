# CropTags consumer web

Public web portal for CropTags (`croptags.com`). It serves the marketing landing page, consumer QR provenance pages for durian trees and bound fruits, and the unlisted release changelog.

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Marketing landing page and sample kit contact form. |
| `/trees/:id` | Public tree provenance page for physical metal QR tags. Shows variety details, taste profile, and care and harvest records in English, Bahasa Melayu, and Chinese. |
| `/fruits/:id` | Consumer Durian Passport page for bound fruit stickers. Links back to the parent tree provenance page. |
| `/changelog` | Unlisted release notes page built directly from `CHANGELOG.md`. |

## Tech stack

- React 19 with Vite 8
- React Router 7
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React icons
- EmailJS (`@emailjs/browser`) for the landing page contact form
- Motion, GSAP, and Lenis for landing page animations

## Prerequisites

- Node.js 20 or newer
- npm

## Local setup

1. Install dependencies.
   ```bash
   npm install
   ```
2. Create a `.env` file in the repository root with the variables listed below.
3. Start the dev server.
   ```bash
   npm run dev
   ```

## Environment variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `VITE_API_BASE_URL` | No | `https://croptags-prod.up.railway.app` | Base URL for the CropTags backend API used by `/fruits/:id`. |
| `VITE_EMAILJS_SERVICE_ID` | For contact form | None | EmailJS service ID used by the landing page contact form. |
| `VITE_EMAILJS_TEMPLATE_ID` | For contact form | None | EmailJS template ID used by the landing page contact form. |
| `VITE_EMAILJS_PUBLIC_KEY` | For contact form | None | EmailJS public key used by the landing page contact form. |

## Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Build the production bundle into `dist/`. |
| `npm run lint` | Run ESLint across the repository. |
| `npm run preview` | Serve the production build locally. |

## Project structure

```text
CHANGELOG.md             Master CropTags release changelog (imported at build time)
src/
  App.jsx                Route definitions
  i18n/                  Translations and language context (en, bm, zh)
  pages/
    changelog/           Unlisted /changelog page
    fruit-detail/        Consumer /fruits/:id Durian Passport page
    landing/             Marketing landing page sections and components
    tree-detail/         Consumer /trees/:id provenance page
  utils/                 Date formatting and changelog parser
```

## Consumer privacy boundary

The `/trees/:id` and `/fruits/:id` pages are public for durian buyers. Do not display internal farmer data such as symptom photos, staff phone numbers, or internal issue records on any web route.

## Release changelog workflow

`CHANGELOG.md` at the root of this repository is the single master changelog for CropTags. Add each release batch at the top using `## vX.Y`, `Released on YYYY-MM-DD.`, `### Mobile app`, and `### Consumer web`. Write entries in plain language for stakeholders. Do not include internal backend, security, or `.apk` download links.

## Deployment

Vercel builds and deploys `main` automatically to `https://croptags.com`. Configure any optional `VITE_*` variables in the Vercel project settings before deploying.
