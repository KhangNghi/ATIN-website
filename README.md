# ATIN website

Public site for the **AgeTech Investor Network** — a curated angel syndication platform developed by [AgeTech Capital](https://agetechcapital.com/) in collaboration with The AgeTech Collaborative™ from AARP.

## Stack

- React 19 + TypeScript
- TanStack Start / Router
- Tailwind CSS v4
- Vite + Nitro (Vercel)

## Local

```bash
npm install
npm run dev
```

The app serves at `http://localhost:8080`.

```bash
npm run typecheck
npm run build
```

## Pages

Home, portfolio, company pages, angels, startups, committee, market, apply, events, FAQ, contact.

Member deal rooms and commitments live on the [investment portal](https://agetechcapital.vessel.co/login), not on this site.

## Brand and photo assets

- `public/brand/` — ATIN lockup (vector, traced from `attachments/AgeTech Investor Network Logo.png`), dark and light versions. `public/favicon.svg` uses the lockup's "A".
- `public/logos/` — portfolio company logos, taken from each company's own website.
- `public/committee/` — committee headshots (from agetechcapital.com / agetechcollaborative.org) and `committee/orgs/` organization logos. Raster images are wrapped in SVG files so they can be committed as text.
- `public/og.jpg` (share card) is generated from `scripts/assets/og.jpg.b64` by `scripts/materialize-binary-assets.mjs`, which runs before `dev`, `build`, and `preview`. Once a real `public/og.jpg` is committed from a normal checkout, that script can be removed.
