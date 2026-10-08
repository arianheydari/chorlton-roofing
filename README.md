# Chorlton Roofing — demo site

Next.js 16.4 (App Router, Cache Components, Tailwind 4).

## Run it

```bash
npm install
npx next dev -p 3100
```

Open http://localhost:3100

## Swap in real images

Put JPGs in `public/images/` with the names in `IMAGE-PROMPTS.md`. They replace the grey placeholders.

## Before going live

- The quote form's **"Request a call back"** button does not send anything yet (`src/components/QuoteWizard.tsx`). The **WhatsApp** button works.
- The before/after slider uses AI images and is labelled "Illustration". Swap in real job photos.
- Set `NEXT_PUBLIC_SITE_URL` to the real domain (used for the sitemap and social cards).
- Ask the owner to check the service copy and the area pages.

Business details live in `src/lib/site.ts`, services in `src/lib/services.ts`, areas in `src/lib/areas.ts`.
