'use client';

import { useEffect, useRef, useState } from 'react';
import { CLIPS, type ClipName } from '@/lib/clips';
import { join, filmsWelcome } from '@/lib/motion';
import s from './clip.module.css';

/** How far below the screen a clip starts to load. */
const LOAD_AHEAD = '600px 0px';

/**
 * One motion clip. The still picture is always there; the film fades in over
 * it when its turn comes and fades out when it ends (src/lib/motion.ts).
 *
 * Screen readers get nothing from here: the words inside a clip are written
 * next to it by the page, as plain text.
 */
export default function Clip({ name, className = '' }: { name: ClipName; className?: string }) {
  const file = CLIPS[name];
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    const video = videoRef.current;
    if (!box || !video || !filmsWelcome()) return;

    const { ended, leave } = join({
      element: box,
      play: () => {
        video.currentTime = 0;
        return video.play();
      },
      hold: () => video.pause(),
      resume: () => video.play(),
      rest: () => {
        video.pause();
        setPlaying(false);
      },
    });
    const onPlaying = () => setPlaying(true);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('ended', ended);
    video.addEventListener('error', ended);

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        video.preload = 'auto';
        loader.disconnect();
      },
      { rootMargin: LOAD_AHEAD },
    );
    loader.observe(box);

    return () => {
      leave();
      loader.disconnect();
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('ended', ended);
      video.removeEventListener('error', ended);
      video.pause();
    };
  }, []);

  return (
    <div ref={boxRef} className={`${s.clip} ${className}`} style={{ aspectRatio: `${file.width} / ${file.height}` }} aria-hidden="true">
      {/* A plain picture: next/image would send it through a paid resizing service for no gain. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.still} src={file.still} width={file.width} height={file.height} alt="" loading="lazy" decoding="async" />
      <video ref={videoRef} className={s.film} data-on={playing || undefined} src={file.src} muted playsInline preload="none" tabIndex={-1} disablePictureInPicture disableRemotePlayback />
    </div>
  );
}
