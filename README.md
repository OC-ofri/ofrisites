# OKAI website

The public website of OKAI: one page about the WhatsApp booking bot, in Hebrew and in English, and the privacy policy. Next.js on Vercel; a merge into `main` publishes by itself.

## The pages

| Address | What it is | Where it lives |
| --- | --- | --- |
| `/` | The bot page in Hebrew (right to left) | `src/app/(he)/` |
| `/en` | The same page in English | `src/app/(en)/` |
| `/privacy` | The privacy policy. Its address is on file with Meta: do not move or rename it. | `src/app/(legacy)/` |

The three folders in brackets are Next.js route groups: each has its own `layout.tsx`, so each page gets its own language, direction and fonts. The brackets are not part of the address.

## Where to change things

- **The words** of the bot page, both languages, and the chat inside the phone: `src/content/botPage.ts`. The Hebrew lines are approved text; a change needs the owner's ok.
- **The WhatsApp number and the email**: `src/lib/contact.ts`. Every button reads them from there.
- **The look**: colors and fonts in `src/app/bot.css`, the sections in `src/components/bot/bot.module.css`, the phone and its chat in `src/components/bot/chat.module.css`.
- **The page itself**: `src/components/bot/BotPage.tsx`; the animated chat is `ChatDemo.tsx`.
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
