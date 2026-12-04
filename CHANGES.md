# Almalakiyah — website update

## What changed
- **Identity**: new palette (maroon `#761113`, blush `#e5c7b8`, cream), the original logo + emblem (`public/assets/img/logo-*.svg`, `emblem*.svg`), and **Tajawal** (self-hosted WOFF, 4 weights ≈ 110 KB, no Google Fonts request).
- **Sections** now follow the company's services and its Instagram content:
  1. Hero – «ثقة تُبنى · ورؤية تمتد»
  2. الخدمات – وساطة · تطوير · تثمين · استشارات · إدارة عقارات (each row opens WhatsApp with a pre-filled message)
  3. الفرص العقارية – «أربع بوابات قبل أي فرصة» + the types of listings posted on Instagram
  4. كيف نعمل – the 6 existing steps
  5. من نحن – vision, mission, values, why Oman (merged from the old Who-we-are / Goals / Strategy / Why-Oman sections)
  6. **تابعنا على إنستغرام** – profile card + latest 6 posts
  7. Footer / contact
- **Speed**: removed GSAP, Lenis, SplitType, the animated canvas background, custom cursor and the full-page `visibility:hidden` until hydration. Animations are CSS + one tiny IntersectionObserver. Plain CSS (`app/css/site.css`), RTL/LTR through logical properties, mobile-first, `prefers-reduced-motion` respected.
- Unreferenced 12 MB images and the unlinked `/projects` and `/properties` pages (which contained placeholder projects in Dubai/Riyadh) were moved to `archive/` (excluded from the build). `sitemap.ts` now lists only real routes.
- New static OG image (`public/assets/img/og-preview.png`).

## Instagram feed
`lib/instagram.ts` reads the latest posts on the server (cached 1 hour) from Instagram's official API.
1. Make sure the account is **Business or Creator**.
2. In Meta for Developers create an app → add *Instagram API with Instagram Login* → generate a **long-lived access token** for `almalakiyah_inv`.
3. Add `INSTAGRAM_ACCESS_TOKEN` in your hosting environment variables (e.g. Vercel → Settings → Environment Variables) and redeploy.
Tokens last 60 days; the code calls the refresh endpoint at most once a day while the site is visited, but check the token after the first month and renew it manually if the feed falls back.
Until the token is set (or if Instagram is unreachable) the section shows 6 bundled educational posts that link to the profile — the page never breaks.
> Not tested against the live API (no token/network in the build environment).

## Needs your confirmation
- `SITE` in `lib/site.ts`: WhatsApp/phone `+968 9948 1717`, email, social links were taken from the previous footer and the business card.
- Copy in `locales/ar.ts` / `en.ts`. Service descriptions and the "four gates" are written from the Instagram content; they contain no results, prices or return promises.
- Tourism/technology: kept only as one line in «من نحن» (as in the old copy). Add a section back when there are real projects to show.

## Run
```
npm install
npm run dev
```
