/**
 * The site's public address, used for absolute links in link previews
 * (the picture and title WhatsApp shows when the link is shared).
 *
 * It is the Vercel address until the address decision is made. Set
 * NEXT_PUBLIC_SITE_URL in Vercel to change it without touching the code.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ofrisites.vercel.app';
