import { botPage, chatScript, type BotLang } from '@/content/botPage';
import { CONTACT_EMAIL, WHATSAPP_URL } from '@/lib/contact';
import ChatDemo from './ChatDemo';
import ChatIcon from './ChatIcon';
import RevealList from './RevealList';
import StickyCta from './StickyCta';
import s from './bot.module.css';

/**
 * A section title. By default it sits at the start of the line with the
 * logo's blue line under it; `centered` puts it in the middle with no line.
 */
function SectionTitle({ children, centered = false }: { children: string; centered?: boolean }) {
  return (
    <div className={`${s.titleBlock} ${centered ? s.titleCentered : ''}`}>
      <h2 className={s.title}>{children}</h2>
      {!centered && <span className={s.underline} aria-hidden="true" />}
    </div>
  );
}

/**
 * The page's one button: it opens a WhatsApp chat with the OKAI line.
 * `data-hides-bar` tells the phone's gold bar to step aside while this
 * button is on screen.
 */
function BotButton({ label }: { label: string }) {
  return (
    <a className={s.cta} href={WHATSAPP_URL} target="_blank" rel="noopener" data-hides-bar>
      <ChatIcon />
      <span>{label}</span>
    </a>
  );
}

/**
 * The whole OKAI bot page in one language. It is rendered on the server;
 * the chat inside the phone, the checkmarks' drawing and the phone's gold
 * bar run in the browser.
 */
export default function BotPage({ lang }: { lang: BotLang }) {
  const t = botPage[lang];

  return (
    <div className={s.page}>
      <div className={s.top}>
        <header className={`${s.wrap} ${s.header}`}>
          <div className={s.brand}>
            <div className={s.logo}>
              <span className={`${s.logoWord} ${s.goldText}`} dir="ltr">OKAI</span>
              <span className={s.logoLine} aria-hidden="true" />
            </div>
            <span className={s.slogan}>{t.slogan}</span>
          </div>
          <a className={s.langLink} href={t.otherLang.href} lang={t.otherLang.lang} hrefLang={t.otherLang.lang}>
            {t.otherLang.label}
          </a>
        </header>

        <section className={s.hero}>
          <div className={s.heroInner}>
            <h1 className={`${s.headline} ${s.goldText}`}>{t.headline}</h1>
            <p className={s.heroSub}>{t.sub}</p>
            <BotButton label={t.cta} />
          </div>
        </section>
      </div>

      <main>
        <section className={`${s.wrap} ${s.section}`}>
          <SectionTitle centered>{t.benefitsTitle}</SectionTitle>
          <RevealList className={s.benefits}>
            {t.benefits.map((b) => (
              <li key={b.lead} className={s.benefit}>
                <svg className={s.benefitCheck} aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 12.5l5 5 10-10.5" pathLength={1} />
                </svg>
                <p className={s.bodyText}>
                  <strong className={s.lead}>{b.lead}</strong>
                  {b.rest}
                </p>
              </li>
            ))}
          </RevealList>
        </section>

        <section className={s.demoBand}>
          <div className={`${s.wrap} ${s.demo}`}>
            <div className={`${s.demoText} ${s.titleBlock}`}>
              <h2 className={s.title}>{t.demoTitle}</h2>
              <p className={s.demoSub}>{t.demoSub}</p>
            </div>
            <div className={s.demoPhone}>
              <ChatDemo script={chatScript} labels={{ play: t.demoPlay, pause: t.demoPause, replay: t.demoReplay }} />
            </div>
            <div className={s.demoCta}>
              <BotButton label={t.cta} />
            </div>
          </div>
        </section>

        <section className={`${s.wrap} ${s.section}`}>
          <SectionTitle>{t.stepsTitle}</SectionTitle>
          <ol className={s.steps}>
            {t.steps.map((step, i) => (
              <li key={step} className={s.step}>
                <span className={`${s.stepNo} ${s.goldText}`} dir="ltr" aria-hidden="true">{i + 1}</span>
                <p className={s.bodyText}>{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <div className={s.bottom}>
        <section className={s.bottomCta}>
          <h2 className={s.bottomLine}>{t.bottomLine}</h2>
          <BotButton label={t.cta} />
        </section>
        <footer className={`${s.wrap} ${s.footer}`} data-hides-bar>
          <span className={s.footerWord} dir="ltr">OKAI</span>
          <div className={s.footerLinks}>
            <a className={`${s.footerLink} ${s.footerLinkPlain}`} href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
            <a className={s.footerLink} href="/privacy">{t.privacy}</a>
          </div>
        </footer>
      </div>

      <StickyCta label={t.cta} />
    </div>
  );
}
