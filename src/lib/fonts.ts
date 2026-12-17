import { Heebo } from 'next/font/google';

/** The bot page's one typeface, for Hebrew and English alike. */
export const heebo = Heebo({
  variable: '--font-bot',
  subsets: ['hebrew', 'latin'],
  weight: ['400', '500', '700', '800', '900'],
  display: 'swap',
});
