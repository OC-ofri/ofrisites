'use client';

import type { ReactNode } from 'react';
import { LangProvider, useLang } from '@/context/LangContext';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { CONTACT_EMAIL, policyContent, type PolicySection } from './content';

/** Renders the contact email inside a text string as a mailto link. */
function withEmailLink(text: string): ReactNode {
  if (!text.includes(CONTACT_EMAIL)) return text;
  const parts = text.split(CONTACT_EMAIL);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="transition-colors duration-200 hover:brightness-125"
          style={{ color: 'var(--blue-light)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          dir="ltr"
        >
          {CONTACT_EMAIL}
        </a>
      )}
    </span>
  ));
}

function Section({ section, index }: { section: PolicySection; index: number }) {
  return (
    <section id={section.id} className="scroll-mt-28">
      <div className="flex items-baseline gap-4 mb-4">
        <span
          aria-hidden
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--blue)',
            letterSpacing: '0.1em',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <h2
          className="text-xl sm:text-2xl font-bold text-white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {section.heading}
        </h2>
      </div>

      <div
        className="space-y-4 ps-9 text-base leading-relaxed"
        style={{ color: 'var(--white-70)', fontFamily: 'var(--font-body)' }}
      >
        {section.paras.map((p, i) => (
          <p key={`p-${i}`}>{withEmailLink(p)}</p>
        ))}

        {section.list && (
          <ul className="space-y-3">
            {section.list.map((item, i) => (
              <li key={`li-${i}`} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: 'var(--blue)' }}
                />
                <span>{withEmailLink(item)}</span>
              </li>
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

function PrivacyContent() {
  const { lang } = useLang();
  const t = policyContent[lang];

  return (
    <main className="site-wrapper">
      <Nav />

      <div className="relative min-h-screen overflow-hidden" style={{ background: 'var(--black)' }}>
        <div className="grid-bg absolute inset-0 pointer-events-none" />
        <div
          className="absolute pointer-events-none"
          style={{
            width: '55vw',
            height: '40vh',
            top: '-5%',
            left: '22%',
            background: 'radial-gradient(ellipse, rgba(26,111,240,0.12) 0%, transparent 65%)',
            filter: 'blur(60px)',
          }}
        />

        <div className="relative max-w-3xl mx-auto px-8 pt-36 pb-28">
          <header className="mb-14">
            <span className="label">{t.badge}</span>
            <h1
              className="mt-4 text-4xl sm:text-5xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t.title}
            </h1>
            <p
              className="mt-3 text-xs"
              style={{ fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em' }}
            >
              {t.updated}
            </p>
            <p
              className="mt-8 text-lg leading-relaxed"
              style={{ color: 'var(--white-70)', fontFamily: 'var(--font-body)' }}
            >
              {t.intro}
            </p>
          </header>

          <div className="space-y-12">
            {t.sections.map((section, i) => (
              <Section key={section.heading} section={section} index={i} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default function PrivacyClient() {
  return (
    <LangProvider>
      <PrivacyContent />
    </LangProvider>
  );
}
