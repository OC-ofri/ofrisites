import type { Metadata } from 'next';
import { accessibilityNotice } from '@/content/accessibilityNotice';
import type { BotLang } from '@/content/botPage';
import { ACCESSIBILITY_PATH } from '@/lib/site';

/** Title and description of the accessibility notice, for one language. */
export function noticeMetadata(lang: BotLang): Metadata {
  const t = accessibilityNotice[lang];
  const path = ACCESSIBILITY_PATH[lang];
  const title = `${t.title} — OKAI`;
  const description = t.paras[0];

  return {
    title,
    description,
    alternates: { canonical: path, languages: { en: ACCESSIBILITY_PATH.en, he: ACCESSIBILITY_PATH.he } },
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
