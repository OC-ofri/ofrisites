/**
 * The page's conductor: it decides which clip moves, so that never more than
 * one does. The chat inside the phone takes its turn here too.
 *
 *  - A clip waits for its turn as a still picture that already says everything.
 *  - When almost all of it is on screen and no other clip is playing, it plays
 *    once, from its start, and rests again on its still picture. So nobody
 *    scrolls into the middle of a story. Then the next one on screen gets its
 *    turn, from the top of the page down.
 *  - A clip that is partly gone gives its turn to one that is all there: the
 *    visitor moved on.
 *  - The clock beside the headline goes round until it leaves the screen.
 *  - A clip that left the screen may play again the next time it is seen.
 *  - What the visitor starts by hand (the chat has a button) takes the turn at
 *    once; a clip it cut short plays again after it.
 *  - The pause button at the top of the page holds everything, the lights
 *    behind the headline included.
 *
 * With reduced motion nothing registers here and the page stays with its still
 * pictures. When the visitor asked their browser to save data, no film loads.
 */

export interface Performer {
  element: HTMLElement;
  /** It has no beginning to miss, so it may start with half of it on screen. */
  early?: boolean;
  /** Asked before its turn. Without it the clip may always play. */
  mayPlay?: () => boolean;
  /** Take the turn. Rejects when there is nothing to play, or it is not allowed. */
  play: () => Promise<void>;
  hold: () => void;
  /** Go on from where it was held. */
  resume: () => Promise<void>;
  /** Stop, and show the still picture. */
  rest: () => void;
}

interface Entry {
  performer: Performer;
  /** Enough of it shows to start it. */
  ready: boolean;
  /** Enough of it shows to let it go on. */
  onScreen: boolean;
  played: boolean;
  /** The visitor started it, so no other clip takes its turn. */
  byHand: boolean;
}

/**
 * How much of a clip must be on screen for it to start, and to go on. A clip
 * taller than the screen (the tall film on a phone held sideways) needs to
 * fill this much of the screen instead.
 */
const TO_START = 0.85;
const TO_GO_ON = 0.5;
const STEPS = Array.from({ length: 21 }, (_, i) => i / 20);

const entries = new Map<HTMLElement, Entry>();
const listeners = new Set<() => void>();
let current: Entry | null = null;
let held = false;
let moved = false;
let observer: IntersectionObserver | null = null;

/** Whether this visitor's device should show motion at all. */
export function motionWelcome(): boolean {
  return typeof IntersectionObserver !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Whether it should also load films for it. */
export function filmsWelcome(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return motionWelcome() && !connection?.saveData;
}

/** Follows a start: one that is refused gives the turn to the next clip. */
function follow(entry: Entry, start: Promise<void>) {
  start.then(noteMotion, (reason: unknown) => {
    // Only cut short, by the pause button or by scrolling on.
    if (reason instanceof DOMException && reason.name === 'AbortError') return;
    if (current === entry) finish(entry);
  });
}

function playNext() {
  if (held) return;
  if (current && (current.ready || current.byHand)) return;
  const waiting = [...entries.values()].filter((e) => e !== current && e.ready && !e.played && (e.performer.mayPlay?.() ?? true));
  if (!waiting.length) return;
  current?.performer.rest();
  const top = (e: Entry) => e.performer.element.getBoundingClientRect().top;
  const next = waiting.reduce((a, b) => (top(b) < top(a) ? b : a));
  next.byHand = false;
  current = next;
  follow(next, next.performer.play());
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
    const most = Math.min(change.boundingClientRect.height, change.rootBounds?.height ?? window.innerHeight);
    const wasOnScreen = entry.onScreen;
    const shown = change.isIntersecting ? change.intersectionRect.height / most : 0;
    entry.onScreen = shown >= TO_GO_ON;
    entry.ready = shown >= (entry.performer.early ? TO_GO_ON : TO_START);
    if (!change.isIntersecting) entry.played = false;
    // Started by hand while less than enough of it showed, it goes on until it is gone.
    const left = wasOnScreen ? !entry.onScreen : !change.isIntersecting;
    if (left && current === entry) {
      entry.performer.rest();
      current = null;
    }
  }
  playNext();
}

/** Back from another tab or app: a clip the browser stopped meanwhile goes on. */
function onVisible() {
  if (document.visibilityState === 'visible' && current && !held) follow(current, current.performer.resume());
}

export interface Turn {
  /** The clip ended, or the visitor stopped it: the next one plays. */
  ended: () => void;
  /** The visitor started it by hand: it is the one that moves now. */
  take: () => void;
  leave: () => void;
}

/** Adds a clip. */
export function join(performer: Performer): Turn {
  const entry: Entry = { performer, ready: false, onScreen: false, played: false, byHand: false };
  if (!observer) {
    observer = new IntersectionObserver(onIntersect, { threshold: STEPS });
    document.addEventListener('visibilitychange', onVisible);
  }
  entries.set(performer.element, entry);
  observer.observe(performer.element);
  return {
    ended: () => finish(entry),
    take: () => {
      if (current !== entry) current?.performer.rest();
      entry.byHand = true;
      current = entry;
    },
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

/** Whether anything has moved on this page yet, so there is something to hold. */
export function hasMoved(): boolean {
  return moved;
}

export function noteMotion() {
  if (moved) return;
  moved = true;
  listeners.forEach((listener) => listener());
}

export function setHeld(value: boolean) {
  held = value;
  if (current) {
    if (held) current.performer.hold();
    else follow(current, current.performer.resume());
  }
  listeners.forEach((listener) => listener());
  playNext();
}

/** Calls back when either of the two above changes. */
export function onMotionChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
