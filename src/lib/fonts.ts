import localFont from 'next/font/local';

/*
 * The site's two typefaces, served from the site itself (`src/fonts/`): a
 * build does not need Google Fonts. Each typeface comes as two files, its
 * Hebrew letters and its Latin letters with digits and punctuation; the
 * `unicode-range` tells the browser which file holds which characters.
 *
 * next/font needs every value below written out in place, so the two
 * ranges are repeated.
 */

/** Heebo, the text typeface: the Hebrew letters. */
const heeboHebrew = localFont({
  src: '../fonts/heebo-hebrew.woff2',
  weight: '100 900',
  variable: '--font-bot-he',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0307-0308, U+0590-05FF, U+200C-2010, U+20AA, U+25CC, U+FB1D-FB4F' }],
});

/** Heebo: Latin letters, digits and punctuation. */
const heeboLatin = localFont({
  src: '../fonts/heebo-latin.woff2',
  weight: '100 900',
  variable: '--font-bot-latin',
  display: 'swap',
  adjustFontFallback: 'Arial',
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

/**
 * Frank Ruhl Libre, the headline typeface (picked by the owner on
 * 18 Dec 2026): the big headline, the section titles and the closing line.
 * This is its Hebrew file.
 */
const frankRuhlHebrew = localFont({
  src: '../fonts/frank-ruhl-libre-hebrew.woff2',
  weight: '300 900',
  variable: '--font-display-he',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0307-0308, U+0590-05FF, U+200C-2010, U+20AA, U+25CC, U+FB1D-FB4F' }],
});

/** Frank Ruhl Libre: Latin letters, digits and punctuation. */
const frankRuhlLatin = localFont({
  src: '../fonts/frank-ruhl-libre-latin.woff2',
  weight: '300 900',
  variable: '--font-display-latin',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

/** All four files' variables, for the `<html>` element of every layout. */
export const fontVariables = [heeboHebrew, heeboLatin, frankRuhlHebrew, frankRuhlLatin].map((font) => font.variable).join(' ');
