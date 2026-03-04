# BambuVilla Infratech LLP — Marketing Website

A fast, informative marketing site for **BambuVilla Infratech LLP**. Content and contact details are sourced from the [BambooSahiHai profile](https://bamboosahihai.com/place/bambuvilla-infratech-llp/).

## Tech Stack

- **Next.js 16** (App Router) — fast, SEO-friendly, static-ready
- **TypeScript** — type safety
- **Tailwind CSS v4** — utility-first styling
- **next/image** — optimized images (Unsplash placeholders; replace with your own or AI-generated assets)

## Requirements

- **Node.js 20+** (required for Next.js 16; use `nvm use 20` or install from [nodejs.org](https://nodejs.org))

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```

## Pages

- **Home** — Hero, services (construction, furniture, décor), CTA
- **About Us** — Story, mission, “Why bamboo”
- **Contact** — Form (name, email, phone, message) posting to `/api/contact`

## Customization

- **Logo**: Replace `public/logo.svg` with your final logo.
- **Favicon**: Replace `src/app/icon.svg` (and optionally add `app/favicon.ico`).
- **Images**: Swap Unsplash URLs in `src/app/page.tsx`, `about/page.tsx`, and `contact/page.tsx` for your own or AI-generated bamboo/construction images.
- **Contact form**: In `src/app/api/contact/route.ts`, wire the payload to your email provider (e.g. Resend, SendGrid) or CRM.

## Content Summary

- Pre-fabricated bamboo construction: cottages, gazebos, pergolas, agro-tourism
- Treated bamboo for strength and durability
- Bamboo furniture for homes, offices, commercial spaces
- Handcrafted bamboo home décor: wall panels, partitions, interior elements
- Natural, functional, sustainable positioning
