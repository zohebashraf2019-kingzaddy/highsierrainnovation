# High Sierra Innovation — Website

Premium bilingual (English / Spanish) website for **High Sierra Innovation** (Steve Lopez Nevada Inc. DBA High Sierra Innovation), a general contractor serving Reno-Tahoe and Northern Nevada.

Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion and Lucide icons. Vercel-ready.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploying on Vercel

1. Import this GitHub repo in Vercel (framework preset: Next.js — no build settings needed).
2. Add the environment variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL` — production URL (canonical URLs, sitemap, structured data)
   - `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO` — form delivery (see below)

## Forms (estimate, contact, project photo submission)

Forms post to `/api/estimate`, `/api/contact` and `/api/submit-project`, which deliver email through [Resend](https://resend.com) (photos sent as attachments for review).

- Until `RESEND_API_KEY` and `MAIL_FROM` are set, forms show an honest **"online submissions aren't active yet — please call/email"** message. They never display a fake success.
- `MAIL_FROM` must use a domain verified in Resend (e.g. `website@highsierrainnovation.com`).
- Spam protection: honeypot field + minimum fill time; server-side validation of all fields.
- Uploads: JPG/PNG/WebP, 2 MB each, max 2 images (configurable in `lib/site.ts`), validated by file signature on the server.
- Customer photo submissions are emailed for review — nothing is ever published automatically.

## Editing content

| What | File |
| --- | --- |
| Company info, phones, licenses, hours, hero video, upload limits, footer credit | `lib/site.ts` |
| Services (all service pages, mega menu) | `lib/services.ts` |
| Projects / portfolio / before-after pairs | `lib/projects.ts` |
| News, FAQ, testimonials, service areas, values, estimate form options | `lib/content.ts` |
| UI text in English + Spanish | `lib/i18n.ts` |

Routes: English at `/…`, Spanish at `/es/…` (handled by `middleware.ts`). Old Wix URLs (`/blank`, `/blank-1` … `/blank-5`) permanently redirect to the new pages (`next.config.ts`).

## Media

- `public/images/projects/` — company project photos (supplied by the client).
- `public/images/logo/` — company logo (background removed, otherwise unchanged).
- **Hero video:** add the approved file at `public/videos/high-sierra-hero.mp4`, then set `heroVideo.enabled: true` in `lib/site.ts`. Until then the hero uses a company photo with a slow cinematic zoom. Video respects reduced-motion settings.
- **Leadership portraits:** add to `public/images/leadership/` and set `portrait` in `lib/site.ts`.
- **Siding, windows, gutters** currently use architectural line illustrations — swap in real photos by adding `image` to those services.
- **Before/after sliders** appear automatically once genuine pairs of the same project are added to a project's `beforeAfter` list.

## Before launch — confirm with the client

- [ ] Contractor license status, classifications, bid limit and insurance (NSCB)
- [ ] Project names, locations and completion dates (currently descriptive titles, flagged "details pending")
- [ ] Remaining photos from the original Wix gallery
- [ ] Business hours (`site.hours`) — none are shown until confirmed
- [ ] Additional service cities (`serviceAreas` → `confirmed: true`)
- [ ] Genuine customer reviews (`testimonials`) or an authorized Google review integration
- [ ] Google review link opens the correct business profile
- [ ] Exact construction process steps (shown as a proposed journey)
- [ ] Footer developer credit approval
- [ ] Privacy policy wording
