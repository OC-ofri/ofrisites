import type { Metadata } from 'next';
import { botPage, type BotLang } from '@/content/botPage';
import { SITE_URL } from '@/lib/site';

/**
 * Title, description and the link preview card (the picture and words
 * WhatsApp shows when the page's link is shared), for one language.
 */
export function botMetadata(lang: BotLang): Metadata {
  const t = botPage[lang];
  const path = lang === 'he' ? '/' : '/en';
  const image = { url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: t.headline };

  return {
    metadataBase: new URL(SITE_URL),
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: path, languages: { he: '/', en: '/en' } },
    openGraph: {
      type: 'website',
      siteName: 'OKAI',
      url: path,
      title: t.metaTitle,
      description: t.metaDescription,
      locale: lang === 'he' ? 'he_IL' : 'en_US',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: t.metaTitle, description: t.metaDescription, images: [image.url] },
  };
}
