import { botPage, chatScript, type BotLang } from '@/content/botPage';
import { whatsappUrl } from '@/lib/contact';
import Benefits from './Benefits';
import ChatDemo from './ChatDemo';
import ChatIcon from './ChatIcon';
import Clients from './Clients';
import Clip from './Clip';
import Lights from './Lights';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import StickyCta from './StickyCta';
import s from './bot.module.css';

/**
 * A section title, in the middle of the page. No line under it: the blue
 * line belongs to the logo.
 */
function SectionTitle({ children }: { children: string }) {
  return (
    <div className={`${s.titleBlock} ${s.titleCentered}`}>
      <h2 className={s.title}>{children}</h2>
    </div>
  );
}

/**
 * The page's one button: it opens a WhatsApp chat with the OKAI line, with
 * the first message already typed. `data-hides-bar` tells the phone's gold
 * bar to step aside while this button is on screen.
 */
function BotButton({ label, href, place }: { label: string; href: string; place: string }) {
  return (
    <a className={s.cta} href={href} target="_blank" rel="noopener" data-hides-bar data-place={place}>
      <ChatIcon />
      <span>{label}</span>
    </a>
  );
}

/**
 * The whole OKAI bot page in one language. It is rendered on the server;
 * the clips, the chat inside the phone, the checkmarks' drawing and the
 * phone's gold bar run in the browser.
 */
export default function BotPage({ lang }: { lang: BotLang }) {
  const t = botPage[lang];
  const chatHref = whatsappUrl(t.firstMessage);

  return (
    <div className={s.page}>
      <div className={s.top}>
        <Lights labels={{ play: t.demoPlay, pause: t.demoPause }} />
        <SiteHeader slogan={t.slogan} otherLang={t.otherLang} />

        <section className={s.hero}>
          <div className={s.heroInner}>
            <h1 className={`${s.headline} ${s.goldText}`}>{t.headline}</h1>
            <div className={s.heroText}>
              <p className={s.heroSub}>{t.sub}</p>
              <BotButton label={t.cta} href={chatHref} place="top" />
              <p className={s.ctaNote}>{t.ctaNote}</p>
            </div>
            <Clip name="clock" className={s.heroClock} first />
          </div>
        </section>
      </div>

      <main>
        <section className={`${s.wrap} ${s.section}`}>
          <SectionTitle>{t.benefitsTitle}</SectionTitle>
          <Benefits benefits={t.benefits} />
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
              <BotButton label={t.cta} href={chatHref} place="chat" />
            </div>
          </div>
        </section>

        <section className={`${s.wrap} ${s.section}`}>
          {/* The clip says the title and the steps, so the written ones stay
              for screen readers only. */}
          <div className={`${s.stepsText} ${t.clips ? s.unseen : ''}`}>
            <SectionTitle>{t.stepsTitle}</SectionTitle>
            <ol className={s.steps}>
              {t.steps.map((step, i) => (
                <li key={step} className={s.step}>
                  <span className={`${s.stepNo} ${s.goldText}`} dir="ltr" aria-hidden="true">{i + 1}</span>
                  <p className={s.bodyText}>{step}</p>
                </li>
              ))}
            </ol>
          </div>
          {t.clips && (
            <>
              <Clip name="steps" className={s.onWide} />
              <Clip name="stepsTall" className={`${s.stepsTall} ${s.onNarrow}`} />
            </>
          )}
        </section>

        {t.clips && (
          <section className={s.film}>
            <Clip name="film" className={`${s.filmWide} ${s.onWide}`} />
            <Clip name="filmTall" className={`${s.filmTall} ${s.onNarrow}`} />
          </section>
        )}
      </main>

      <div className={s.bottom}>
        <section className={s.bottomCta}>
          <Clients title={t.clientsTitle} clients={t.clients} />
          <h2 className={s.bottomLine}>{t.bottomLine}</h2>
          <BotButton label={t.cta} href={chatHref} place="end" />
        </section>
        <SiteFooter lang={lang} />
      </div>

      <StickyCta label={t.cta} href={chatHref} />
    </div>
  );
}
