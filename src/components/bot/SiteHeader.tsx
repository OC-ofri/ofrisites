import type { BotLang } from '@/content/botPage';
import s from './bot.module.css';

interface SiteHeaderProps {
  slogan: string;
  /** The link to the same page in the other language. */
  otherLang: { label: string; href: string; lang: BotLang };
  /** When given, the logo is a link to this address (the home page). */
  homeHref?: string;
}

/** The top of every page: the OKAI logo with its slogan, and the language link. */
export default function SiteHeader({ slogan, otherLang, homeHref }: SiteHeaderProps) {
  const logo = (
    <>
      <span className={`${s.logoWord} ${s.goldText}`} dir="ltr">OKAI</span>
      <span className={s.logoLine} aria-hidden="true" />
    </>
  );

  return (
    <header className={`${s.wrap} ${s.header}`}>
      <div className={s.brand}>
        {homeHref ? (
          <a className={s.logo} href={homeHref} aria-label="OKAI">{logo}</a>
        ) : (
          <div className={s.logo}>{logo}</div>
        )}
        <span className={s.slogan}>{slogan}</span>
      </div>
      <a className={s.langLink} href={otherLang.href} lang={otherLang.lang} hrefLang={otherLang.lang}>
        {otherLang.label}
      </a>
    </header>
  );
}
