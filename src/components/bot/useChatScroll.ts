'use client';

import { useCallback, useEffect, useRef, type RefObject } from 'react';

/** What is left of a glide's speed after one millisecond: an iPhone's own rate. */
const GLIDE = 0.998;
/** Pixels per millisecond: a slower release does not glide, and a glide ends here. */
const SLOWEST = 0.03;
/** A finger that rested this long before it left, in milliseconds, throws nothing. */
const RESTED = 80;
/** This close to its end, in pixels, the chat counts as standing at its newest message. */
const NEAR_END = 12;

/** What the visitor's hand means for the chat that plays. */
interface Hand {
  /** The finger, or the glide after it, moves the chat right now. */
  busy: boolean;
  /** The visitor went back to read, so new messages do not pull the chat down. */
  away: boolean;
  /** A message came while the hand was busy. */
  missed: boolean;
}

function showNewest(list: HTMLElement) {
  list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
}

/**
 * Scrolls the chat inside the phone by touch, and hands the movement to the
 * page where the chat ends.
 *
 * On a small screen the chat covers almost everything, and an iPhone lets a
 * scroll box keep the finger and bounce at its end. So for touch the chat is
 * no scroll box for the browser:
 *
 *  - A swipe that the chat has no room for is never touched here. The browser
 *    scrolls the page with it, as anywhere else.
 *  - A swipe that the chat has room for moves the chat. When the chat reaches
 *    its end under the finger, the rest of the swipe moves the page.
 *
 * With a mouse, or without JavaScript, the chat stays an ordinary scroll box.
 */
function moveByTouch(list: HTMLElement, hand: Hand): () => void {
  // The bubbles come and go while the chat plays; a finger that landed on one
  // would be lost with it. So the list itself is what the finger touches.
  list.dataset.touch = '';

  /** Who has the finger: nobody yet, the chat (this code) or the browser. */
  let owner: 'open' | 'chat' | 'browser' = 'browser';
  let target: 'chat' | 'page' = 'chat';
  let at = { x: 0, y: 0, time: 0 };
  /** Where the chat stands. Kept here, because browsers round what they give back. */
  let position = 0;
  /** The part of a pixel the page still owes. */
  let owed = 0;
  let speed = 0;
  let frame = 0;

  const room = () => Math.max(list.scrollHeight - list.clientHeight, 0);

  const movePage = (by: number) => {
    owed += by;
    const whole = Math.trunc(owed);
    owed -= whole;
    if (whole) window.scrollBy({ top: whole, behavior: 'instant' });
  };

  /** Moves the chat, and returns what it has no room for. */
  const moveChat = (by: number): number => {
    const end = room();
    // The chat may have become shorter meanwhile: only the finger's own way counts.
    const from = Math.min(position, end);
    position = Math.min(Math.max(from + by, 0), end);
    list.scrollTop = position;
    hand.away = position < end - NEAR_END;
    return from + by - position;
  };

  const letGo = () => {
    hand.busy = false;
    if (hand.missed && !hand.away) showNewest(list);
    hand.missed = false;
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    owner = 'browser';
    if (hand.busy) letGo();
  };

  /** The movement goes on after the finger left. A glide of the chat ends at the chat's end. */
  const glide = () => {
    let last = performance.now();
    const step = (now: number) => {
      const passed = now - last;
      last = now;
      const by = speed * passed;
      speed *= GLIDE ** passed;
      if (target === 'page') movePage(by);
      else if (moveChat(by)) speed = 0;
      if (Math.abs(speed) > SLOWEST) frame = requestAnimationFrame(step);
      else if (hand.busy) letGo();
    };
    frame = requestAnimationFrame(step);
  };

  const onStart = (event: TouchEvent) => {
    if (event.touches.length > 1) return; // Two fingers zoom.
    at = { x: event.touches[0].clientX, y: event.touches[0].clientY, time: event.timeStamp };
    target = 'chat';
    owed = 0;
    speed = 0;
    owner = 'open';
  };

  const onMove = (event: TouchEvent) => {
    if (owner === 'browser') return;
    const { clientX: x, clientY: y } = event.touches[0];
    const by = at.y - y;
    if (owner === 'open') {
      position = list.scrollTop;
      // An iPhone asks only once, at the first movement. If that one goes
      // sideways the direction is still open, so the swipe is kept: the page
      // gets its part from here. A zoomed page does move sideways.
      const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
      const sideways = zoomed && Math.abs(at.x - x) > Math.abs(by);
      const hasRoom = by > 0 ? position < room() - 1 : by === 0 || position > 1;
      if (sideways || !hasRoom || !event.cancelable) {
        owner = 'browser';
        return;
      }
      owner = 'chat';
      hand.busy = true;
    }
    event.preventDefault();
    const passed = Math.max(event.timeStamp - at.time, 1);
    speed = speed * 0.3 + (by / passed) * 0.7;
    at = { x, y, time: event.timeStamp };
    if (!by) return;
    const rest = moveChat(by);
    target = rest ? 'page' : 'chat';
    if (rest) movePage(rest);
  };

  const onEnd = (event: TouchEvent) => {
    if (owner !== 'chat') return;
    owner = 'browser';
    const thrown = event.timeStamp - at.time < RESTED && Math.abs(speed) > SLOWEST;
    // A glide of the page leaves the chat free.
    if (!thrown || target === 'page') letGo();
    if (thrown) glide();
  };

  // A finger anywhere on the page ends a glide; this runs before onStart.
  window.addEventListener('touchstart', stop, { passive: true, capture: true });
  list.addEventListener('touchstart', onStart, { passive: true });
  list.addEventListener('touchmove', onMove, { passive: false });
  list.addEventListener('touchend', onEnd);
  list.addEventListener('touchcancel', stop);
  return () => {
    stop();
    delete list.dataset.touch;
    window.removeEventListener('touchstart', stop, { capture: true });
    list.removeEventListener('touchstart', onStart);
    list.removeEventListener('touchmove', onMove);
    list.removeEventListener('touchend', onEnd);
    list.removeEventListener('touchcancel', stop);
  };
}

/**
 * Lets the visitor move the chat, on a touch screen with moveByTouch.
 *
 * Returns what the chat calls when a message arrived: it brings the newest one
 * into view, but never pulls the chat out of the visitor's hand.
 */
export function useChatScroll(listRef: RefObject<HTMLElement | null>): () => void {
  const hand = useRef<Hand>({ busy: false, away: false, missed: false });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    // A tablet can get a mouse or a trackpad while the page is open.
    const touch = window.matchMedia('(hover: none) and (pointer: coarse)');
    let undo: (() => void) | null = null;
    const choose = () => {
      undo?.();
      undo = touch.matches ? moveByTouch(list, hand.current) : null;
      if (!touch.matches) hand.current.away = false;
    };
    choose();
    touch.addEventListener('change', choose);
    return () => {
      touch.removeEventListener('change', choose);
      undo?.();
    };
  }, [listRef]);

  return useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    // A chat that starts again has nothing further up to read.
    if (list.scrollHeight <= list.clientHeight) hand.current.away = false;
    if (hand.current.busy) hand.current.missed = true;
    else if (!hand.current.away) showNewest(list);
  }, [listRef]);
}
