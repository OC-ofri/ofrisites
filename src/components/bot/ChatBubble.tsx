'use client';

import { useLayoutEffect, useRef } from 'react';
import type { ChatLine } from '@/content/botPage';
import s from './chat.module.css';

/** How long the typing dots take to open into the message, in milliseconds. */
const OPEN_MS = 340;

interface ChatBubbleProps {
  line: ChatLine;
  /** The bot is still "typing" this line: show the three dots, not the text. */
  typing: boolean;
  /** Off for the still picture of the chat, before anything has played. */
  animate: boolean;
}

/**
 * One bubble of the chat in the phone.
 *
 * A bot line is first shown as typing dots. When its text arrives the same
 * bubble opens from the dots' size to the message's size, out of its own
 * corner, and the words fade in. A customer line grows from its corner.
 */
export default function ChatBubble({ line, typing, animate }: ChatBubbleProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  /** The size of the dots bubble, kept while the bot "types". */
  const dots = useRef<{ width: number; height: number } | null>(null);
  const isBot = line.from === 'bot';

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typing) {
      dots.current = { width: el.offsetWidth, height: el.offsetHeight };
      return;
    }
    const from = dots.current;
    dots.current = null;
    if (!from || !animate || typeof el.animate !== 'function') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // The chat is right-to-left, so the bot's bubble is pinned at its top
    // right corner: it opens to the left and downward.
    const left = Math.max(0, el.offsetWidth - from.width);
    const bottom = Math.max(0, el.offsetHeight - from.height);
    const corners = getComputedStyle(el).borderRadius;
    el.animate(
      [
        { clipPath: `inset(0px 0px ${bottom}px ${left}px round ${corners})` },
        { clipPath: `inset(0px 0px 0px 0px round ${corners})` },
      ],
      { duration: OPEN_MS, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  }, [typing, animate]);

  const classes = [s.bubble, isBot ? s.bot : s.customer, animate ? s.grow : '', typing ? s.typing : ''].join(' ');

  return (
    <p ref={ref} className={classes} aria-hidden={typing || undefined}>
      {typing ? (
        <>
          <span className={s.dot} />
          <span className={s.dot} />
          <span className={s.dot} />
        </>
      ) : (
        <span className={animate && isBot ? s.words : undefined}>{line.text}</span>
      )}
    </p>
  );
}
