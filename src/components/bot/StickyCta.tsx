'use client';

import { useEffect, useState } from 'react';
import { WHATSAPP_URL } from '@/lib/contact';
import ChatIcon from './ChatIcon';
import s from './sticky.module.css';

/**
 * Phones only: a slim gold bar fixed to the bottom of the screen, so the way
 * to the bot is always one tap away.
 *
 * It shows only while none of the page's own gold buttons is on screen, and
 * it steps aside for the footer, so it never covers a button or a link.
 * Elements that hide the bar carry `data-hides-bar`.
 */
export default function StickyCta({ label }: { label: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll('[data-hides-bar]');
    if (!targets.length || typeof IntersectionObserver === 'undefined') return;

    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setShown(onScreen.size === 0);
      },
      // A button counts as "on screen" a little before it rises above the
      // bar, so the bar is gone by the time the button would sit under it.
      { rootMargin: '0px 0px 88px 0px' },
    );
    targets.forEach((target) => observer.observe(target));

    // Older iPhones show a button's pressed state only when the page listens
    // for touches. This listener does nothing else.
    const noop = () => {};
    document.addEventListener('touchstart', noop, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener('touchstart', noop);
    };
  }, []);

  return (
    <div className={`${s.bar} ${shown ? s.shown : ''}`}>
      <a className={s.button} href={WHATSAPP_URL} target="_blank" rel="noopener">
        <ChatIcon size={20} />
        <span>{label}</span>
      </a>
    </div>
  );
}
