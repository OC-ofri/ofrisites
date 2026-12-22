'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { Analytics } from '@vercel/analytics/next';

/** The event's name in Vercel's dashboard: a tap on a button that opens the chat. */
const TAP_EVENT = 'WhatsApp tap';

/**
 * Counts page views and taps on the WhatsApp buttons, with Vercel Web
 * Analytics: no cookies, nothing that identifies a visitor. The privacy
 * policy says so under "This website": change the two together.
 *
 * One listener on the page covers every button, so the buttons stay plain
 * links. Each button names its spot on the page in `data-place`.
 */
export default function VisitCounter() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (!link) return;
      track(TAP_EVENT, {
        place: link.dataset.place ?? 'other',
        language: document.documentElement.lang,
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return <Analytics />;
}
