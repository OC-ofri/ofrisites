import type { Metadata } from 'next';
import type { BotLang } from '@/content/botPage';
import { policyContent } from '@/content/privacyPolicy';
import { POLICY_PATH } from '@/lib/site';

/** The English description, as it has been on the page since it went on file with Meta. */
const DESCRIPTION_EN =
  'How OKAI handles personal data in its WhatsApp booking assistants and on this website: what we process, why, who receives it, and how to request access or deletion.';

/**
 * Title and description of the privacy policy, for one language. The Hebrew
 * description is the policy's own opening paragraph.
 */
export function policyMetadata(lang: BotLang): Metadata {
  const t = policyContent[lang];
  const path = POLICY_PATH[lang];
  const title = `${t.title} — OKAI`;
  const description = lang === 'en' ? DESCRIPTION_EN : t.intro;

  return {
    title,
    description,
    alternates: { canonical: path, languages: { en: POLICY_PATH.en, he: POLICY_PATH.he } },
    openGraph: {
      type: 'website',
      siteName: 'OKAI',
      url: path,
      title,
      description,
      locale: lang === 'he' ? 'he_IL' : 'en_US',
    },
    twitter: { card: 'summary', title, description },
  };
}
