import { Frank_Ruhl_Libre, Heebo } from 'next/font/google';

/** The text typeface, for Hebrew and English alike. */
export const heebo = Heebo({
  variable: '--font-bot',
  subsets: ['hebrew', 'latin'],
  weight: ['400', '500', '700', '800', '900'],
  display: 'swap',
});

/**
 * The headline typeface, picked by the owner on 18 Dec 2026: the big
 * headline, the section titles and the closing line. It is a variable font,
 * so one file carries every weight.
 */
export const frankRuhl = Frank_Ruhl_Libre({
  variable: '--font-display',
  subsets: ['hebrew', 'latin'],
  display: 'swap',
});

/** Both typefaces' variables, for the `<html>` element of every layout. */
export const fontVariables = `${heebo.variable} ${frankRuhl.variable}`;
