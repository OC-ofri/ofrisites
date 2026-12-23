'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { LIGHTS } from '@/lib/clips';
import { filmsWelcome, hasMoved, isHeld, noteMotion, onMotionChange, setHeld } from '@/lib/motion';
import s from './clip.module.css';

/**
 * The slow lights behind the headline: blue ones and gold ones, a message and
 * its answer, that find each other. They lie over the page's own navy glow and
 * fade in once they really play, so the headline never waits for them.
 *
 * The small button in the corner holds everything that moves on the page. It
 * shows from the moment something moved, the lights or any clip.
 */
export default function Lights({ labels }: { labels: { play: string; pause: string } }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const held = useSyncExternalStore(onMotionChange, isHeld, () => false);
  const moved = useSyncExternalStore(onMotionChange, hasMoved, () => false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !filmsWelcome()) return;
    video.src = window.matchMedia('(max-aspect-ratio: 1/1)').matches ? LIGHTS.tall : LIGHTS.wide;

    let onScreen = false;
    const update = () => {
      // A browser that refuses to play leaves the page with its own glow.
      if (onScreen && !isHeld()) void video.play().catch(() => undefined);
      else video.pause();
    };
    const onPlaying = () => {
      setOn(true);
      noteMotion();
    };
    video.addEventListener('playing', onPlaying);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    const stopListening = onMotionChange(update);
    // A browser may stop a film while the visitor is in another tab or app.
    const onVisible = () => {
      if (document.visibilityState === 'visible') update();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      video.removeEventListener('playing', onPlaying);
      observer.disconnect();
      stopListening();
      document.removeEventListener('visibilitychange', onVisible);
      video.pause();
    };
  }, []);

  return (
    <>
      <video ref={ref} className={s.lights} data-on={on || undefined} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" disablePictureInPicture disableRemotePlayback />
      {moved && (
        <button type="button" className={s.hold} onClick={() => setHeld(!held)} aria-label={held ? labels.play : labels.pause}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d={held ? 'M8 5.5v13l11-6.5z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} />
          </svg>
        </button>
      )}
    </>
  );
}
