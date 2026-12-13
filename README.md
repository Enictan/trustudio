# Tru Studio website

The public site for Tru Studio, thetrustudio.com. Built with Next.js 15 and Tailwind 4, following the Tru Studio design system: full-bleed footage, Inter type, and a light touch of glass on floating controls only.

## Pages

- `/` Home: reel loop, recent films, what we make, weddings, crew, sound, enquiry form
- `/work` Every film in sideways rows by category, a details panel and the reel (`/work#reel`)
- `/sound` Mixes from the edit suite with a player and mood filter

Old addresses (`/weddings`, `/livestreams`, `/about`, `/contact`) redirect to where that content lives now.

## How it connects to the dashboard

Content is managed in the Tru Studio dashboard (Tru Studio Bot) on its **Website** page.

- **Films and mixes**: the site reads `DASHBOARD_URL/api/public/website` (https://app.thetrustudio.com) (refreshed every 5 minutes). Only films that are published and have the client's OK appear. Until anything is published, the site shows a few built-in films so it's never empty.
- **Reviews and price**: approved public testimonials and the lowest wedding package price come from the same feed.
- **Enquiries**: the form posts to this site's `/api/enquire`, which forwards to the dashboard's inquiry form. Enquiries land in Bookings → Inquiries with the usual instant reply email.

## Setup

```bash
cp .env.example .env.local   # set DASHBOARD_URL
npm install
npm run dev
```

On Vercel, add `DASHBOARD_URL` under Project → Settings → Environment Variables.
