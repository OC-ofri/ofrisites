import { CONTACT_EMAIL } from '@/lib/contact';
import s from './bot.module.css';

/**
 * The registered business behind OKAI. Meta links okaibook.com to it only
 * when this name stands on the site, so it stays on every page. The pages are
 * built ahead of time: the year is the year of the last publish.
 */
const OWNER_LINE = `© ${new Date().getFullYear()} OFRISITES`;

/**
 * The bottom of every page: OKAI and the business behind it, the business
 * email and, on the bot page, the link to the privacy policy.
 * `data-hides-bar` tells the phone's gold bar to step aside while the footer
 * is on screen.
 */
export default function SiteFooter({ privacy }: { privacy?: { label: string; href: string } }) {
  return (
    <footer className={`${s.wrap} ${s.footer}`} data-hides-bar>
      <div className={s.footerBrand}>
        <span className={s.footerWord} dir="ltr">OKAI</span>
        <span className={s.footerOwner} dir="ltr">{OWNER_LINE}</span>
      </div>
      <div className={s.footerLinks}>
        <a className={`${s.footerLink} ${s.footerLinkPlain}`} href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
        {privacy && <a className={s.footerLink} href={privacy.href}>{privacy.label}</a>}
      </div>
    </footer>
  );
}
