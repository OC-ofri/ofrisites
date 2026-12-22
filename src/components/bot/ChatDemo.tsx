'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChatLine } from '@/content/botPage';
import ChatBubble from './ChatBubble';
import { useChatScroll } from './useChatScroll';
import s from './chat.module.css';

/**
 * The page's "quick video": a phone in which the OKAI bot's chat plays out,
 * one message after another.
 *
 *  - poster   the chat is shown from its start, before anything played;
 *  - playing  messages arrive one at a time (the bot "types" before each of its own,
 *             and the typing dots open into the message);
 *  - paused   stopped where it was;
 *  - done     the whole chat is shown, scrolled to its last message.
 *
 * Where the stylesheet pins the phone to the screen, the visitor's own scroll
 * plays the chat (useChatScroll) and there is no button. Elsewhere it plays on
 * a timer, in the phases above: it starts by itself the first time the phone
 * scrolls into view, unless the visitor asked their device for reduced motion,
 * and the gold button pauses, resumes and replays.
 *
 * Screen readers get the whole chat as plain text, not the moving one.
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
  const [played, setPlayed] = useState(0);
  /** Counts the plays, so every play starts with fresh bubbles. */
  const [run, setRun] = useState(0);
  const phoneRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const autoStarted = useRef(false);

  const scrolled = useChatScroll(phoneRef, script);
  const still = !scrolled && phase === 'poster';
  const shown = scrolled ? scrolled.shown : played;

  const next: ChatLine | undefined = script[played];
  // The bot's next line is already in the chat as typing dots. The dots stay
  // while the chat is paused.
  const typing = scrolled ? scrolled.typing : phase !== 'poster' && next?.from === 'bot';
  const visible = still ? script : script.slice(0, shown + (typing ? 1 : 0));

  // One step of the chat per timer.
  useEffect(() => {
    if (phase !== 'playing') return;
    const delay = !next ? END_DELAY : next.from === 'bot' ? BOT_DELAY : CUSTOMER_DELAY;
    const id = window.setTimeout(() => {
      if (next) setPlayed((n) => n + 1);
      else setPhase('done');
    }, delay);
    return () => window.clearTimeout(id);
  }, [phase, next]);

  // Keep the newest message in view while the chat plays.
  useEffect(() => {
    const list = listRef.current;
    if (!list || still) return;
    list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }, [still, shown, typing]);

  // On a timer: start once, when most of the phone is on screen.
  const byScroll = scrolled !== null;
  useEffect(() => {
    const phone = phoneRef.current;
    if (byScroll || !phone || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || autoStarted.current) return;
        autoStarted.current = true;
        setRun((n) => n + 1);
        setPlayed(0);
        setPhase('playing');
      },
      { threshold: 0.6 },
    );
    observer.observe(phone);
    return () => observer.disconnect();
  }, [byScroll]);

  function onButton() {
    autoStarted.current = true;
    if (phase === 'playing') {
      setPhase('paused');
    } else if (phase === 'paused') {
      setPhase('playing');
    } else {
      setRun((n) => n + 1);
      setPlayed(0);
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
          <div className={`${s.list} ${phase === 'paused' ? s.held : ''}`} ref={listRef} aria-hidden="true" tabIndex={-1}>
            {visible.map((line, i) => (
              <ChatBubble key={`${run}-${i}`} line={line} typing={typing && i === shown} animate={!still} />
            ))}
          </div>
          <div className={s.forReaders}>
            {script.map((line, i) => (
              <p key={i}>{line.text}</p>
            ))}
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
