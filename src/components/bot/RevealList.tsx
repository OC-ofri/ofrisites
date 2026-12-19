'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Two lines that come into view together draw one after the other. */
const STAGGER_MS = 120;

/**
 * A list whose lines learn when they scroll into view. A line that is still
 * below the screen gets `data-reveal="wait"`, and `data-reveal="in"` the
 * moment it comes up; the styles use that to draw the line's checkmark.
 *
 * Nothing is hidden without this script: with no JavaScript, with reduced
 * motion, or for lines already on screen, the lines are left as they are.
 */
export default function RevealList({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const waiting = Array.from(list.children).filter(
      (item): item is HTMLElement => item instanceof HTMLElement && item.getBoundingClientRect().top >= window.innerHeight,
    );
    if (!waiting.length) return;
    waiting.forEach((item) => {
      item.dataset.reveal = 'wait';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
          entry.target.style.setProperty('--reveal-delay', `${order * STAGGER_MS}ms`);
          entry.target.dataset.reveal = 'in';
          observer.unobserve(entry.target);
          order += 1;
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.35 },
    );
    waiting.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      waiting.forEach((item) => {
        delete item.dataset.reveal;
      });
    };
  }, []);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
