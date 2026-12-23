'use client';

import { useCallback, useEffect, useRef, type RefObject } from 'react';

/** What is left of a glide's speed after one millisecond: an iPhone's own rate. */
const GLIDE = 0.998;
/** Pixels per millisecond: a slower release does not glide, and a glide ends here. */
const SLOWEST = 0.03;
/** A finger that rested this long before it left, in milliseconds, throws nothing. */
const RESTED = 80;

/**
 * Scrolls the chat inside the phone by touch, and hands the movement to the
 * page where the chat ends.
 *
 * On a small screen the chat covers almost everything, and an iPhone lets a
 * scroll box keep the finger and bounce at its end. So on touch screens the
 * chat is no scroll box for the browser:
 *
 *  - A swipe that the chat has no room for is never touched here. The browser
 *    scrolls the page with it, as anywhere else.
 *  - A swipe that the chat has room for moves the chat. When the chat reaches
 *    its end under the finger, the rest of the swipe moves the page.
 *
 * With a mouse, or without JavaScript, the chat stays an ordinary scroll box.
 *
 * Returns whether the visitor is moving the chat right now.
 */
export function useChatScroll(listRef: RefObject<HTMLElement | null>): () => boolean {
  const busy = useRef(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    list.style.overflowY = 'hidden';

    /** Who has the finger: nobody yet, the chat (this code) or the browser. */
    let owner: 'open' | 'chat' | 'browser' = 'browser';
    let target: 'chat' | 'page' = 'chat';
    let at = { y: 0, time: 0 };
    /** Where the chat stands. Kept here, because browsers round what they give back. */
    let position = 0;
    /** The part of a pixel the page still owes. */
    let owed = 0;
    let speed = 0;
    let frame = 0;

    const room = () => list.scrollHeight - list.clientHeight;

    const movePage = (by: number) => {
      owed += by;
      const whole = Math.trunc(owed);
      owed -= whole;
      if (whole) window.scrollBy({ top: whole, behavior: 'instant' });
    };

    /** Moves the chat, and the page by what the chat has no room for. */
    const move = (by: number) => {
      const next = Math.min(Math.max(position + by, 0), room());
      const rest = position + by - next;
      position = next;
      list.scrollTop = next;
      target = rest ? 'page' : 'chat';
      if (rest) movePage(rest);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      owner = 'browser';
      busy.current = false;
    };

    /** The movement goes on after the finger left. A glide of the chat ends at the chat's end. */
    const glide = () => {
      let last = performance.now();
      const step = (now: number) => {
        const passed = now - last;
        last = now;
        const by = speed * passed;
        speed *= GLIDE ** passed;
        if (target === 'page') {
          movePage(by);
        } else {
          position = Math.min(Math.max(position + by, 0), room());
          list.scrollTop = position;
          if (position === 0 || position === room()) speed = 0;
        }
        if (Math.abs(speed) > SLOWEST) frame = requestAnimationFrame(step);
        else busy.current = false;
      };
      frame = requestAnimationFrame(step);
    };

    const onStart = (event: TouchEvent) => {
      // Two fingers zoom, and a zoomed page is moved around by the browser.
      if (event.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1.01) return;
      at = { y: event.touches[0].clientY, time: event.timeStamp };
      position = list.scrollTop;
      owed = 0;
      speed = 0;
      owner = 'open';
    };

    const onMove = (event: TouchEvent) => {
      if (owner === 'browser') return;
      const y = event.touches[0].clientY;
      const by = at.y - y;
      if (owner === 'open') {
        // An iPhone asks only once, at the first movement. If that one goes
        // sideways the direction is still open, so the swipe is kept: the page
        // gets its part from here.
        const hasRoom = by > 0 ? position < room() - 1 : by === 0 || position > 1;
        if (!hasRoom || !event.cancelable) {
          owner = 'browser';
          return;
        }
        owner = 'chat';
        busy.current = true;
      }
      event.preventDefault();
      const passed = Math.max(event.timeStamp - at.time, 1);
      speed = speed * 0.3 + (by / passed) * 0.7;
      at = { y, time: event.timeStamp };
      move(by);
    };

    const onEnd = (event: TouchEvent) => {
      if (owner !== 'chat') return;
      owner = 'browser';
      if (event.timeStamp - at.time < RESTED && Math.abs(speed) > SLOWEST) glide();
      else busy.current = false;
    };

    // A finger anywhere on the page ends a glide; this runs before onStart.
    window.addEventListener('touchstart', stop, { passive: true, capture: true });
    list.addEventListener('touchstart', onStart, { passive: true });
    list.addEventListener('touchmove', onMove, { passive: false });
    list.addEventListener('touchend', onEnd);
    list.addEventListener('touchcancel', stop);
    return () => {
      stop();
      list.style.overflowY = '';
      window.removeEventListener('touchstart', stop, { capture: true });
      list.removeEventListener('touchstart', onStart);
      list.removeEventListener('touchmove', onMove);
      list.removeEventListener('touchend', onEnd);
      list.removeEventListener('touchcancel', stop);
    };
  }, [listRef]);

  return useCallback(() => busy.current, []);
}
