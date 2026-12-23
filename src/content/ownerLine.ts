import type { BotLang } from './botPage';

/**
 * The footer's line that names the registered business behind the brand. Meta
 * links okaibook.com to OFRISITES only when that name stands on the site.
 *
 * DRAFT: Ofri picks one of the three. Set PICK to his letter, then delete
 * the other two before the merge.
 */
interface OwnerLine {
  he: string;
  en: string;
  /** Always left to right: without it "©" jumps to the wrong side in Hebrew. */
  ltr?: boolean;
}

const OPTIONS = {
  a: { he: 'OKAI הוא מותג של OFRISITES', en: 'OKAI is a brand of OFRISITES' },
  b: { he: 'OKAI, מבית OFRISITES', en: 'OKAI, by OFRISITES' },
  c: { he: '© 2026 OFRISITES', en: '© 2026 OFRISITES', ltr: true },
} satisfies Record<string, OwnerLine>;

const PICK: keyof typeof OPTIONS = 'a';

const line: OwnerLine = OPTIONS[PICK];

export const ownerLine = (lang: BotLang): { text: string; dir?: 'ltr' } => ({
  text: line[lang],
  dir: line.ltr ? 'ltr' : undefined,
});
