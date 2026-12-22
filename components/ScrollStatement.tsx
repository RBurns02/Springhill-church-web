'use client';

import { useEffect, useRef } from 'react';

/**
 * Large welcome text that lights up word by word as it scrolls into view.
 * The words are plain text: without JavaScript, or with reduced motion, they simply show.
 */
export default function ScrollStatement({ heading, text }: { heading: string; text: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>('[data-word]'));
    el.classList.add('is-armed');
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts as the block enters the lower part of the screen and is fully lit by the time it sits mid-screen.
      const progress = (vh * 0.9 - rect.top) / (rect.height + vh * 0.24);
      const lit = Math.round(Math.max(0, Math.min(1, progress)) * words.length);
      words.forEach((word, i) => word.classList.toggle('is-lit', i < lit));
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
    };
  }, []);

  const split = (value: string) => value.split(' ').map((word, i) => <span data-word="" key={i}>{word} </span>);
  return (
    <div className="sh-say" ref={root}>
      <h2>{split(heading)}</h2>
      <p>{split(text)}</p>
    </div>
  );
}
