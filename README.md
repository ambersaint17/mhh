# Amber Saint, portfolio v2 ("Blue Hour")

Next.js 15 (App Router) + TypeScript, no UI framework, plain CSS tokens. Free-tier friendly: images are pre-sized, nothing uses Vercel's image optimiser, and the 3D viewer loads only on tap.

##  Edit the content
Everything the page says lives in two files:
- `src/content/data.ts`: communities, services, case studies, reviews, FAQ.
- `src/lib/site.ts`: links, Cal.com URL, Discord ID, the "Ask Claude" prompt.

## Replace the case-study covers with real screenshots
Drop a file over `public/work/<slug>.webp` (budget-growth, pixel-interactive, tower), 1600x1000. Same filename, nothing else to change.
Add real numbers to a case study by editing its `context` and `did` lists in `data.ts`.

## Add a review
Add an object to `REVIEWS` in `data.ts` and put a 160x160 `.webp` avatar in `public/img/`.

## Deploy
1. Replace the contents of your site folder with this project.
2. Vercel > Settings > Framework Preset: Next.js (clear any custom build or output settings).
3. Add the env vars from `.env.example`.
4. Push. Vercel builds it.

## Cal.com
Create the account at cal.com with the username `ambersaint`, add a 30-minute event, and the "Book a call" buttons already point at https://cal.com/ambersaint.

## Local
`npm install && npm run dev`
