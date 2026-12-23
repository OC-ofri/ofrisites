'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChatLine } from '@/content/botPage';
import { join, motionWelcome, type Turn } from '@/lib/motion';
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
 * It starts by itself when the phone scrolls into view and no clip of the page
 * is moving (src/lib/motion.ts), unless the visitor asked their device for
 * reduced motion. It waits while the phone is off the screen. The gold button
 * pauses, resumes and replays; from its first press the chat is the visitor's
 * and no longer starts by itself.
 *
 * Screen readers get the whole chat as plain text, not the moving one.
 */
type Phase = 'poster' | 'playing' | 'paused' | 'done';

/** How long the bot "types" before its message shows, in milliseconds. */
const BOT_DELAY = 1100;
/** How long the customer takes to answer. */
const CUSTOMER_DELAY = 1300;
/** A bot message longer than this many letters gets extra reading time, per letter. */
const LONG_MESSAGE = 60;
const READING_TIME = 15;
/** A breath after the last message, before the replay button shows. */
const END_DELAY = 900;

interface ChatDemoProps {
  script: ChatLine[];
  labels: { play: string; pause: string; replay: string };
}

/** How long to wait before a line shows, given the line before it. */
function delayBefore(next: ChatLine | undefined, previous: ChatLine | undefined): number {
  if (!next) return END_DELAY;
  if (next.from === 'bot') return BOT_DELAY;
  return CUSTOMER_DELAY + Math.max(0, (previous?.text.length ?? 0) - LONG_MESSAGE) * READING_TIME;
}

export default function ChatDemo({ script, labels }: ChatDemoProps) {
  const [phase, setPhase] = useState<Phase>('poster');
  const [shown, setShown] = useState(0);
  /** Counts the plays, so every play starts with fresh bubbles. */
  const [run, setRun] = useState(0);
  const phoneRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const isMovedByHand = useChatScroll(listRef);
  /** Whether the chat started by itself, and whether it still may. */
  const started = useRef(false);
  const mayStart = useRef(true);
  /** The chat's place among the page's clips. */
  const turn = useRef<Turn | null>(null);

  // The visitor's own first message is there from the start: they tapped Send.
  const first = script[0]?.from === 'customer' ? 1 : 0;

  const next: ChatLine | undefined = script[shown];
  const delay = delayBefore(next, script[shown - 1]);
  // The bot's next line is already in the chat as typing dots. The dots stay
  // while the chat is paused.
  const typing = phase !== 'poster' && next?.from === 'bot';
  const visible = phase === 'poster' ? script : script.slice(0, shown + (typing ? 1 : 0));

  // One step of the chat per timer.
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setTimeout(() => {
      if (next) {
        setShown((n) => n + 1);
        return;
      }
      setPhase('done');
      mayStart.current = false;
      turn.current?.ended();
    }, delay);
    return () => window.clearTimeout(id);
  }, [phase, next, delay]);

  // Keep the newest message in view while the chat plays, but never pull the
  // chat out of the visitor's hand.
  useEffect(() => {
    const list = listRef.current;
    if (!list || phase === 'poster' || isMovedByHand()) return;
    list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }, [phase, shown, typing, isMovedByHand]);

  // Take turns with the page's clips.
  useEffect(() => {
    const phone = phoneRef.current;
    if (!phone || !motionWelcome()) return;
    const stop = () => setPhase((now) => (now === 'playing' ? 'paused' : now));
    const go = () => {
      if (!mayStart.current) return Promise.reject(new Error('The chat already played'));
      if (!started.current) {
        started.current = true;
        setRun((n) => n + 1);
        setShown(first);
      }
      setPhase('playing');
      return Promise.resolve();
    };
    const place = join({ element: phone, play: go, hold: stop, resume: go, rest: stop });
    turn.current = place;
    return () => {
      turn.current = null;
      place.leave();
    };
  }, [first]);

  function onButton() {
    if (phase === 'playing') {
      // Stopped by hand, it goes on only by hand.
      mayStart.current = false;
      setPhase('paused');
      turn.current?.ended();
      return;
    }
    if (phase !== 'paused') {
      started.current = true;
      setRun((n) => n + 1);
      setShown(first);
    }
    mayStart.current = true;
    setPhase('playing');
    turn.current?.take();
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
              <ChatBubble key={`${run}-${i}`} line={line} typing={typing && i === shown} animate={phase !== 'poster'} />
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
