/**
 * The page's conductor: it decides which clip moves, so that never more than
 * one does.
 *
 *  - A clip waits for its turn as a still picture that already says everything.
 *  - When it is on screen and no other clip is playing, it plays once, from its
 *    start, and rests again on its still picture. Then the next one on screen
 *    gets its turn, from the top of the page down.
 *  - A clip that left the screen may play again the next time it is seen.
 *  - The pause button at the top of the page holds everything, the lights
 *    behind the headline included.
 *
 * With reduced motion, or when the visitor asked their browser to save data,
 * nothing registers here and the page stays with its still pictures.
 */

export interface Performer {
  element: HTMLElement;
  /** Start from the beginning. Rejects when the browser does not allow it. */
  play: () => Promise<void>;
  hold: () => void;
  resume: () => void;
  /** Stop, and show the still picture. */
  rest: () => void;
}

interface Entry {
  performer: Performer;
  onScreen: boolean;
  played: boolean;
}

/** How much of a clip must be on screen before it may play. */
const ENOUGH = 0.5;

const entries = new Map<HTMLElement, Entry>();
const listeners = new Set<() => void>();
let current: Entry | null = null;
let held = false;
let observer: IntersectionObserver | null = null;

/** Whether this visitor's device is one that should show motion at all. */
export function motionAllowed(): boolean {
  if (typeof IntersectionObserver === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return !connection?.saveData;
}

function playNext() {
  if (held || current) return;
  const waiting = [...entries.values()].filter((e) => e.onScreen && !e.played);
  if (!waiting.length) return;
  const top = (e: Entry) => e.performer.element.getBoundingClientRect().top;
  const next = waiting.reduce((a, b) => (top(b) < top(a) ? b : a));
  current = next;
  next.performer.play().catch(() => {
    // The visitor scrolled on, or pressed pause, before it could start: its
    // turn comes again. Anything else means the browser does not allow it.
    if (current !== next) return;
    if (held) current = null;
    else finish(next);
  });
}

/** A clip's turn is over: it rests, and the next one plays. */
function finish(entry: Entry) {
  entry.played = true;
  entry.performer.rest();
  if (current === entry) current = null;
  playNext();
}

function onIntersect(changes: IntersectionObserverEntry[]) {
  for (const change of changes) {
    const entry = entries.get(change.target as HTMLElement);
    if (!entry) continue;
    entry.onScreen = change.isIntersecting && change.intersectionRatio >= ENOUGH;
    if (!change.isIntersecting) entry.played = false;
    if (!entry.onScreen && current === entry) {
      entry.performer.rest();
      current = null;
    }
  }
  playNext();
}

/** Adds a clip. Returns what the clip calls when it ends, and how to leave. */
export function join(performer: Performer): { ended: () => void; leave: () => void } {
  const entry: Entry = { performer, onScreen: false, played: false };
  observer ??= new IntersectionObserver(onIntersect, { threshold: [0, ENOUGH] });
  entries.set(performer.element, entry);
  observer.observe(performer.element);
  return {
    ended: () => finish(entry),
    leave: () => {
      observer?.unobserve(performer.element);
      entries.delete(performer.element);
      if (current === entry) current = null;
    },
  };
}

/* ── The pause button ────────────────────────────────────────────────────── */

export function isHeld(): boolean {
  return held;
}

export function setHeld(value: boolean) {
  held = value;
  if (current) {
    if (held) current.performer.hold();
    else current.performer.resume();
  }
  listeners.forEach((listener) => listener());
  playNext();
}

export function onHeldChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
