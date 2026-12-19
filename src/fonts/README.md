# The site's font files

The two typefaces are served from the site itself, so a build does not need
Google Fonts and a visitor's browser makes no request to another company.

| File | Typeface | Part | Weights |
| --- | --- | --- | --- |
| `heebo-hebrew.woff2` | Heebo (the text) | Hebrew | 100 to 900 |
| `heebo-latin.woff2` | Heebo | Latin, digits, punctuation | 100 to 900 |
| `frank-ruhl-libre-hebrew.woff2` | Frank Ruhl Libre (headline and titles) | Hebrew | 300 to 900 |
| `frank-ruhl-libre-latin.woff2` | Frank Ruhl Libre | Latin, digits, punctuation | 300 to 900 |

Each is a variable font: one file carries every weight. They were downloaded
from Google Fonts on 18 Dec 2026 (Heebo v28, Frank Ruhl Libre v23), unchanged.
Both typefaces are licensed under the SIL Open Font License 1.1
(https://openfontlicense.org), which allows using and redistributing them;
each file carries its own copyright and license notice.

They are loaded in `src/lib/fonts.ts`.
