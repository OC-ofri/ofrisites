import type { BotLang } from '@/content/botPage';
import { ownerLine } from '@/content/ownerLine';
import { CONTACT_EMAIL } from '@/lib/contact';
import s from './bot.module.css';

/**
 * The bottom of every page: OKAI and the business behind it, the business
 * email and, on the bot page, the link to the privacy policy.
 * `data-hides-bar` tells the phone's gold bar to step aside while the footer
 * is on screen.
 */
export default function SiteFooter({ lang, privacy }: { lang: BotLang; privacy?: { label: string; href: string } }) {
  const owner = ownerLine(lang);

  return (
    <footer className={`${s.wrap} ${s.footer}`} data-hides-bar>
      <div className={s.footerBrand}>
        <span className={s.footerWord} dir="ltr">OKAI</span>
        <span className={s.footerOwner} dir={owner.dir}>{owner.text}</span>
      </div>
      <div className={s.footerLinks}>
        <a className={`${s.footerLink} ${s.footerLinkPlain}`} href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
        {privacy && <a className={s.footerLink} href={privacy.href}>{privacy.label}</a>}
      </div>
    </footer>
  );
}
