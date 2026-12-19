import { CONTACT_EMAIL } from '@/lib/contact';
import s from './bot.module.css';

/**
 * The bottom of every page: OKAI, the business email and, on the bot page,
 * the link to the privacy policy. `data-hides-bar` tells the phone's gold
 * bar to step aside while the footer is on screen.
 */
export default function SiteFooter({ privacy }: { privacy?: { label: string; href: string } }) {
  return (
    <footer className={`${s.wrap} ${s.footer}`} data-hides-bar>
      <span className={s.footerWord} dir="ltr">OKAI</span>
      <div className={s.footerLinks}>
        <a className={`${s.footerLink} ${s.footerLinkPlain}`} href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
        {privacy && <a className={s.footerLink} href={privacy.href}>{privacy.label}</a>}
      </div>
    </footer>
  );
}
