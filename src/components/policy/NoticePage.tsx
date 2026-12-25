import type { ReactNode } from 'react';
import { accessibilityNotice } from '@/content/accessibilityNotice';
import { botPage, type BotLang } from '@/content/botPage';
import { CONTACT_EMAIL, WHATSAPP_NUMBER_LOCAL, WHATSAPP_URL } from '@/lib/contact';
import { ACCESSIBILITY_PATH, HOME_PATH } from '@/lib/site';
import SiteFooter from '@/components/bot/SiteFooter';
import SiteHeader from '@/components/bot/SiteHeader';
import b from '@/components/bot/bot.module.css';
import s from './policy.module.css';

/** Shows the phone number and the email inside a sentence as links. */
function withContactLinks(text: string): ReactNode[] {
  return text.split(new RegExp(`(${WHATSAPP_NUMBER_LOCAL}|${CONTACT_EMAIL.replaceAll('.', '\\.')})`)).map((part) => {
    if (part === WHATSAPP_NUMBER_LOCAL) {
      return <a key={part} className={s.contact} href={WHATSAPP_URL} data-place="accessibility" dir="ltr">{part}</a>;
    }
    if (part === CONTACT_EMAIL) {
      return <a key={part} className={s.contact} href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{part}</a>;
    }
    return part;
  });
}

/**
 * The accessibility notice in one language, in the look of the privacy policy.
 * Every word comes from `src/content/accessibilityNotice.ts`.
 */
export default function NoticePage({ lang }: { lang: BotLang }) {
  const t = accessibilityNotice[lang];
  const site = botPage[lang];
  const other = site.otherLang.lang;

  return (
    <div className={`${b.page} ${s.glow} ${s.short}`}>
      <SiteHeader
        slogan={site.slogan}
        otherLang={{ label: site.otherLang.label, href: ACCESSIBILITY_PATH[other], lang: other }}
        homeHref={HOME_PATH[lang]}
      />

      <main className={s.intro}>
        <h1 className={`${s.title} ${b.goldText}`}>{t.title}</h1>
        {t.paras.map((para) => (
          <p key={para} className={s.lead}>{withContactLinks(para)}</p>
        ))}
      </main>

      <SiteFooter lang={lang} here="accessibility" />
    </div>
  );
}
