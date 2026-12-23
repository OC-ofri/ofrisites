import type { Metadata } from 'next';
import SiteFooter from '@/components/bot/SiteFooter';
import SiteHeader from '@/components/bot/SiteHeader';
import s from '@/components/bot/bot.module.css';
import n from '@/components/bot/notFound.module.css';
import { botPage, notFoundPage } from '@/content/botPage';
import { fontVariables } from '@/lib/fonts';
import { HOME_PATH, POLICY_PATH } from '@/lib/site';
import './bot.css';

export const metadata: Metadata = {
  title: 'OKAI',
};

/**
 * Any address the site does not have. Next.js serves this file on its own,
 * outside both root layouts, so it brings its own html, fonts and styles.
 * It is the bot page's look: the header, one gold line, one gold button home.
 */
export default function GlobalNotFound() {
  const t = botPage.he;

  return (
    <html lang="he" dir="rtl" className={fontVariables}>
      <body>
        <div className={`${s.page} ${n.page}`}>
          <div className={`${s.top} ${n.fill}`}>
            <SiteHeader slogan={t.slogan} otherLang={t.otherLang} homeHref={HOME_PATH.he} />
            <main className={n.main}>
              <h1 className={`${n.title} ${s.goldText}`}>{notFoundPage.title}</h1>
              <a className={s.cta} href={HOME_PATH.he}>{notFoundPage.back}</a>
            </main>
          </div>
          <SiteFooter lang="he" privacy={{ label: t.privacy, href: POLICY_PATH.he }} />
        </div>
      </body>
    </html>
  );
}
