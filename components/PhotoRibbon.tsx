'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

export type RibbonPhoto = { src: string; alt: string; position?: string };

/**
 * A row of tall photos that glides sideways as the page scrolls.
 * Without JavaScript, or with reduced motion, it is a row you can swipe.
 */
export default function PhotoRibbon({ photos }: { photos: RibbonPhoto[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current;
    const row = track.current;
    if (!el || !row || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.add('is-armed');
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -80 || rect.top > vh + 80) return;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
      const travel = Math.max(0, row.scrollWidth - el.clientWidth);
      row.style.transform = `translate3d(${(-progress * travel).toFixed(1)}px, 0, 0)`;
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      el.classList.remove('is-armed');
      row.style.transform = '';
    };
  }, []);

  return (
    <div className="sh-ribbon" ref={root}>
      <ul className="sh-ribbon-track" ref={track}>
        {photos.map(photo => (
          <li key={photo.src}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 62vw, 340px" style={{ objectFit: 'cover', objectPosition: photo.position ?? 'center' }} />
          </li>
        ))}
      </ul>
    </div>
  );
}
