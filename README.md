# OKAI website

The public website of OKAI: one page about the WhatsApp booking bot, in Hebrew and in English, and the privacy policy. Next.js on Vercel; a merge into `main` publishes by itself.

## The pages

| Address | What it is | Where it lives |
| --- | --- | --- |
| `/` | The bot page in Hebrew (right to left) | `src/app/(he)/` |
| `/en` | The same page in English | `src/app/(en)/` |
| `/privacy` | The privacy policy in English. Its address is on file with Meta: do not move or rename it. | `src/app/(en)/privacy/` |
| `/privacy/he` | The privacy policy in Hebrew | `src/app/(he)/privacy/he/` |
| `/accessibility` | The accessibility notice in Hebrew | `src/app/(he)/accessibility/` |
| `/en/accessibility` | The accessibility notice in English | `src/app/(en)/en/accessibility/` |

The two folders in brackets are Next.js route groups, one per language: each has its own `layout.tsx`, so its pages get the right language and direction. The brackets are not part of the address.

## Where to change things

- **The words** of the bot page, both languages, and the chat inside the phone: `src/content/botPage.ts`. The Hebrew lines are approved text; a change needs the owner's ok.
- **The WhatsApp number and the email**: `src/lib/contact.ts`. Every button reads them from there.
- **The typefaces**: the font files in `src/fonts/` (served from the site, not from Google), loaded in `src/lib/fonts.ts`. Heebo for the text, Frank Ruhl Libre for the headline and the titles.
- **The look**: colors in `src/app/bot.css`, the sections in `src/components/bot/bot.module.css`, the phone and its chat in `src/components/bot/chat.module.css`.
- **The page itself**: `src/components/bot/BotPage.tsx`; the animated chat is `ChatDemo.tsx`. The header and the footer are shared with the privacy policy: `SiteHeader.tsx`, `SiteFooter.tsx`.
- **The privacy policy**: its words in `src/content/privacyPolicy.ts` (both languages; a change of wording is a change to a legal text), its layout in `src/components/policy/`.
- **The businesses named on the page**: `clients` in `src/content/botPage.ts` (both languages). Only a business that agreed; its name comes off within 7 days when it asks or leaves.
- **The accessibility notice**: its words in `src/content/accessibilityNotice.ts` (both languages; a legal text too, true only while the business is an עוסק פטור), its layout in `src/components/policy/NoticePage.tsx`.
- **The browser icon**: `src/app/icon.png`, `apple-icon.png`, `favicon.ico`, cut from the OKAI logo.
- **The link preview pictures** (what WhatsApp shows beside the link): `public/og-he.jpg`, `public/og-en.jpg`. They are drawn from the running page by `scripts/make-link-previews.mjs`; run it again when the headline or the line under it changes.
- **The site's address**, used in link previews: `NEXT_PUBLIC_SITE_URL`, with `https://ofrisites.vercel.app` as the default (`src/lib/site.ts`).

## Run and check

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build
```
