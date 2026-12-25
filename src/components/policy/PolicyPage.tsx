import type { ReactNode } from 'react';
import { botPage, type BotLang } from '@/content/botPage';
import { CONTACT_EMAIL, policyContent, type PolicySection } from '@/content/privacyPolicy';
import { HOME_PATH, POLICY_PATH } from '@/lib/site';
import SiteFooter from '@/components/bot/SiteFooter';
import SiteHeader from '@/components/bot/SiteHeader';
import b from '@/components/bot/bot.module.css';
import s from './policy.module.css';

/** Shows the contact email inside a sentence as a link that opens a mail to it. */
function withEmailLink(text: string): ReactNode {
  if (!text.includes(CONTACT_EMAIL)) return text;
  const parts = text.split(CONTACT_EMAIL);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
      )}
    </span>
  ));
}

/** One numbered part of the policy. `id` is the anchor a link can jump to. */
function Section({ section, index }: { section: PolicySection; index: number }) {
  return (
    <section id={section.id} className={s.section}>
      <span className={`${s.number} ${b.goldText}`} dir="ltr" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h2 className={s.heading}>{section.heading}</h2>
      <div className={s.text}>
        {section.paras.map((p, i) => (
          <p key={`p-${i}`}>{withEmailLink(p)}</p>
        ))}
        {section.list && (
          <ul className={s.list}>
            {section.list.map((item, i) => (
              <li key={`li-${i}`}>{withEmailLink(item)}</li>
            ))}
          </ul>
        )}
        {section.after?.map((p, i) => (
          <p key={`a-${i}`}>{withEmailLink(p)}</p>
        ))}
      </div>
    </section>
  );
}

/**
 * The privacy policy in one language, in the same look as the bot page.
 * Every word comes from `src/content/privacyPolicy.ts`; this file only
 * lays the words out. It is rendered on the server, with no script.
 */
export default function PolicyPage({ lang }: { lang: BotLang }) {
  const t = policyContent[lang];
  const site = botPage[lang];
  const other = site.otherLang.lang;

  return (
    <div className={`${b.page} ${s.glow}`}>
      <SiteHeader
        slogan={site.slogan}
        otherLang={{ label: site.otherLang.label, href: POLICY_PATH[other], lang: other }}
        homeHref={HOME_PATH[lang]}
      />

      <main data-policy>
        <header className={s.intro}>
          <span className={s.badge} data-policy-badge>{t.badge}</span>
          <h1 className={`${s.title} ${b.goldText}`}>{t.title}</h1>
          <p className={s.updated}>{t.updated}</p>
          <p className={s.lead}>{t.intro}</p>
        </header>

        <div className={s.sections}>
          {t.sections.map((section, i) => (
            <Section key={section.heading} section={section} index={i} />
          ))}
        </div>
      </main>

      <SiteFooter lang={lang} here="privacy" />
    </div>
  );
}
