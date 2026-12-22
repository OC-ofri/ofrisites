'use client';

import { useEffect, useState, type RefObject } from 'react';
import type { ChatLine } from '@/content/botPage';

/** Where the chat stands while the visitor scrolls through it. */
export interface ScrolledChat {
  /** How many messages have arrived. */
  shown: number;
  /** The bot is "typing" the next one. */
  typing: boolean;
}

/** The part of the scroll that plays the chat; the rest holds the finished chat still. */
const PLAYED_BY = 0.9;
/** How far into its share of the scroll a bot message starts to be typed. */
const TYPING_FROM = 0.35;

/** The nearest box, from the phone outward, that the stylesheet pins to the screen. */
function pinnedBox(phone: HTMLElement): HTMLElement | null {
  for (let el: HTMLElement | null = phone; el && el !== document.body; el = el.parentElement) {
    if (getComputedStyle(el).position === 'sticky') return el;
  }
  return null;
}

/**
 * Plays the chat by the page's own scroll: the phone stays pinned while the
 * page moves past it, and each stretch of scroll brings the next message.
 * Scrolling back takes messages away again.
 *
 * The stylesheets decide where this happens (`position: sticky`): not on a
 * short screen, and not for a visitor who asked for reduced motion. There the
 * hook returns null and the chat plays on a timer, with its own button.
 */
export function useChatScroll(phoneRef: RefObject<HTMLElement | null>, script: ChatLine[]): ScrolledChat | null {
  const [chat, setChat] = useState<ScrolledChat | null>(null);

  useEffect(() => {
    const phone = phoneRef.current;
    if (!phone) return;
    let pin: HTMLElement | null = null;
    let frame = 0;

    const read = () => {
      frame = 0;
      const track = pin?.parentElement;
      if (!pin || !track) {
        setChat(null);
        return;
      }
      const box = pin.getBoundingClientRect();
      const room = track.getBoundingClientRect();
      const length = room.height - box.height;
      const progress = length > 0 ? (box.top - room.top) / length : 1;
      // The first message is there from the start; the others share the scroll.
      const steps = Math.min(1, Math.max(0, progress / PLAYED_BY)) * (script.length - 1);
      const shown = 1 + Math.floor(steps + 0.001);
      const typing = script[shown]?.from === 'bot' && steps % 1 > TYPING_FROM;
      setChat((now) => (now && now.shown === shown && now.typing === typing ? now : { shown, typing }));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    const onResize = () => {
      pin = pinnedBox(phone);
      onScroll();
    };

    onResize();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [phoneRef, script]);

  return chat;
}
