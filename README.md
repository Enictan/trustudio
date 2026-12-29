# Tru Studio website

The public site for Tru Studio, thetrustudio.com. Built with Next.js 15 and Tailwind 4, following the Tru Studio design system: full-bleed footage, Inter type, and a light touch of glass on floating controls only.

## Pages

- `/` Home, `/weddings`, `/work` (every film by category, with a pop-up player and the reel at `/work#reel`), `/sound`, `/studio`, `/enquire`, `/careers`
- `/films/<title>-<id>` One page per film (`src/app/films/[slug]`), with its video details for Google. Addresses come from `filmPath` in `src/lib/content.ts`
- `/corporate-event-videography`, `/live-streaming`, `/documentary-films`, `/birthday-videography`, `/burial-videography`: a page per kind of work, words in `src/lib/services.ts`. Google is only shown a page once a film in its category is published

Search: titles and descriptions sit in each page's `metadata`; what Google reads is in `src/lib/seo.tsx`; the page list is `src/app/sitemap.ts`. The Search Console check is the `verification` line in `src/app/layout.tsx`; keep it there.

Old addresses (`/livestreams`, `/about`, `/contact`) redirect to where that content lives now.

## How it connects to the dashboard

Content is managed in the Tru Studio dashboard (Tru Studio Bot) on its **Website** page.

- **Films and mixes**: the site reads `DASHBOARD_URL/api/public/website` (https://app.thetrustudio.com) (refreshed every minute). Only films that are published and have the client's OK appear. Until anything is published, the site shows a few built-in films so it's never empty.
- **Reviews and price**: approved public testimonials and the lowest wedding package price come from the same feed.
- **Enquiries**: the form posts to this site's `/api/enquire`, which forwards to the dashboard's inquiry form. Enquiries land in Bookings → Inquiries with the usual instant reply email.

## Setup

```bash
cp .env.example .env.local   # set DASHBOARD_URL
npm install
npm run dev
```

On Vercel, add `DASHBOARD_URL` under Project → Settings → Environment Variables.
