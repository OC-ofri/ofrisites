/**
 * The site's public address, used for absolute links in link previews
 * (the picture and title WhatsApp shows when the link is shared).
 *
 * okaibook.com is OKAI's address since 19 Dec 2026. ofrisites.vercel.app
 * still serves the same site, because Meta's app holds its /privacy link.
 * Set NEXT_PUBLIC_SITE_URL in Vercel to change it without touching the code.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://okaibook.com';

/** Where each language's home page lives. Hebrew is the site's first language. */
export const HOME_PATH = { he: '/', en: '/en' } as const;

/**
 * Where each language's privacy policy lives. `/privacy` (English) is on
 * file with Meta: do not move or rename it.
 */
export const POLICY_PATH = { en: '/privacy', he: '/privacy/he' } as const;

/** Where each language's accessibility notice lives. */
export const ACCESSIBILITY_PATH = { he: '/accessibility', en: '/en/accessibility' } as const;
