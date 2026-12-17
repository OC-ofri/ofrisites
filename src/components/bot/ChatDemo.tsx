'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChatLine } from '@/content/botPage';
import s from './chat.module.css';

/**
 * The page's "quick video": a phone in which the OKAI bot's chat plays out,
 * one message after another.
 *
 *  - poster   the chat is shown from its start, before anything played;
 *  - playing  messages arrive one at a time (the bot "types" before each of its own);
 *  - paused   stopped where it was;
 *  - done     the whole chat is shown, scrolled to its last message.
 *
 * It starts by itself the first time the phone scrolls into view, unless the
 * visitor asked their device for reduced motion. The gold button pauses,
 * resumes and replays.
 */
type Phase = 'poster' | 'playing' | 'paused' | 'done';

/** How long the bot "types" before its message shows, in milliseconds. */
const BOT_DELAY = 1100;
/** How long the customer takes to answer. */
const CUSTOMER_DELAY = 1300;
/** A breath after the last message, before the replay button shows. */
const END_DELAY = 900;

interface ChatDemoProps {
  script: ChatLine[];
  labels: { play: string; pause: string; replay: string };
}

export default function ChatDemo({ script, labels }: ChatDemoProps) {
  const [phase, setPhase] = useState<Phase>('poster');
  const [shown, setShown] = useState(0);
  const phoneRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const autoStarted = useRef(false);

  const next: ChatLine | undefined = script[shown];
  const visible = phase === 'poster' ? script : script.slice(0, shown);
  const typing = phase === 'playing' && next?.from === 'bot';

  // One step of the chat per timer.
  useEffect(() => {
    if (phase !== 'playing') return;
    const delay = !next ? END_DELAY : next.from === 'bot' ? BOT_DELAY : CUSTOMER_DELAY;
    const id = window.setTimeout(() => {
      if (next) setShown((n) => n + 1);
      else setPhase('done');
    }, delay);
    return () => window.clearTimeout(id);
  }, [phase, next]);

  // Keep the newest message in view while the chat plays.
  useEffect(() => {
    const list = listRef.current;
    if (!list || phase === 'poster') return;
    list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }, [phase, shown, typing]);

  // Start once, when most of the phone is on screen.
  useEffect(() => {
    const phone = phoneRef.current;
    if (!phone || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || autoStarted.current) return;
        autoStarted.current = true;
        setShown(0);
        setPhase('playing');
      },
      { threshold: 0.6 },
    );
    observer.observe(phone);
    return () => observer.disconnect();
  }, []);

  function onButton() {
    autoStarted.current = true;
    if (phase === 'playing') {
      setPhase('paused');
    } else if (phase === 'paused') {
      setPhase('playing');
    } else {
      setShown(0);
      setPhase('playing');
    }
  }

  const label = phase === 'playing' ? labels.pause : phase === 'done' ? labels.replay : labels.play;

  return (
    <div className={s.phoneWrap} ref={phoneRef}>
      {/* The bot speaks Hebrew, so the chat is right-to-left in both languages. */}
      <div className={s.phone} dir="rtl" lang="he">
        <div className={s.screen}>
          <div className={s.chatHead}>
            <span className={s.avatar} dir="ltr" aria-hidden="true">OKAI</span>
            <span className={s.chatName} dir="ltr">OKAI</span>
          </div>
          <div className={s.list} ref={listRef}>
            {visible.map((line, i) => (
              <p key={i} className={`${s.bubble} ${line.from === 'bot' ? s.bot : s.customer} ${phase === 'poster' ? '' : s.arrive}`}>
                {line.text}
              </p>
            ))}
            {typing && (
              <p className={`${s.bubble} ${s.bot} ${s.typing}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </p>
            )}
          </div>
        </div>
      </div>
      <button type="button" className={s.playButton} onClick={onButton} aria-label={label}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          {phase === 'playing' ? (
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          ) : phase === 'done' ? (
            <path d="M12 5V2L7.5 6 12 10V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z" />
          ) : (
            <path d="M8 5.5v13l11-6.5z" />
          )}
        </svg>
      </button>
    </div>
  );
}
