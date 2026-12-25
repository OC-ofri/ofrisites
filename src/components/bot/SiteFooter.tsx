import { botPage, type BotLang } from '@/content/botPage';
import { CONTACT_EMAIL } from '@/lib/contact';
import { ACCESSIBILITY_PATH, POLICY_PATH } from '@/lib/site';
import s from './bot.module.css';

/**
 * The registered business behind OKAI. Meta links okaibook.com to it only
 * when this name stands on the site, so it stays on every page. The pages are
 * built ahead of time: the year is the year of the last publish.
 */
const OWNER_LINE = `© ${new Date().getFullYear()} OFRISITES`;

/**
 * The bottom of every page: OKAI and the business behind it, the business
 * email, and the links to the privacy policy and the accessibility notice.
 * `here` leaves out the link to the page the footer stands on.
 * `data-hides-bar` tells the phone's gold bar to step aside while the footer
 * is on screen.
 */
export default function SiteFooter({ lang, here }: { lang: BotLang; here?: 'privacy' | 'accessibility' }) {
  const t = botPage[lang];

  return (
    <footer className={`${s.wrap} ${s.footer}`} data-hides-bar>
      <div className={s.footerBrand}>
        <span className={s.footerWord} dir="ltr">OKAI</span>
        <span className={s.footerOwner} dir="ltr">{OWNER_LINE}</span>
      </div>
      <div className={s.footerLinks}>
        <a className={`${s.footerLink} ${s.footerLinkPlain}`} href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
        <div className={s.footerLegal}>
          {here !== 'privacy' && <a className={s.footerLink} href={POLICY_PATH[lang]}>{t.privacy}</a>}
          {here !== 'accessibility' && <a className={s.footerLink} href={ACCESSIBILITY_PATH[lang]}>{t.accessibility}</a>}
        </div>
      </div>
    </footer>
  );
}
