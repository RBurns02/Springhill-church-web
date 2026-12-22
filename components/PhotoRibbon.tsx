'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export type RibbonPhoto = { src: string; alt: string; position?: string };

// How fast the row drifts, in pixels a second: SLOWEST on a phone, FASTEST on a wide screen.
// Slow enough to take in each photo as it passes; a photo needs about ten seconds to cross its
// own width. Raise both numbers for a quicker drift, lower them for a slower one.
const SLOWEST = 22;
const FASTEST = 34;
const driftSpeed = () => Math.max(SLOWEST, Math.min(FASTEST, window.innerWidth * 0.024));

/**
 * A row of photos that drifts slowly sideways by itself and never follows the page scroll.
 * It can be dragged or swiped to look around, and paused with the button beneath it.
 * Without JavaScript, or with reduced motion, it is a still row you can swipe.
 */
export default function PhotoRibbon({ photos }: { photos: RibbonPhoto[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const stopped = useRef(false);
  const offset = useRef<number | null>(null);   // how far the row has travelled, kept between effects
  const inset = useRef(0);                       // the still row's left margin, so arming does not shift it
  const [copies, setCopies] = useState(1);       // 1: a still row. 2 or more: the row repeated, drifting
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (track.current) inset.current = parseFloat(window.getComputedStyle(track.current).paddingLeft) || 0;
    setCopies(2);
  }, []);

  useEffect(() => {
    const el = root.current;
    const row = track.current;
    if (!el || !row || copies < 2) return;

    let period = 0;       // the width of one full set of photos
    let speed = 0;        // pixels a second right now; eases towards the drift speed
    let last = 0;
    let frame = 0;
    let held = false;
    let pointerX = 0;
    let pointerAt = 0;
    let moved = 0;
    let fling = 0;
    let fetched = false;

    const measure = () => {
      period = row.scrollWidth / copies;
      if (period <= 0) return;
      if (offset.current === null) offset.current = period - inset.current;
      // A very wide screen needs more than two sets to stay full.
      const needed = Math.ceil(el.clientWidth / period) + 1;
      if (needed > copies) setCopies(needed);
    };
    const paint = () => {
      if (period <= 0 || offset.current === null) return;
      offset.current = ((offset.current % period) + period) % period;
      row.style.transform = `translate3d(${(-offset.current).toFixed(2)}px, 0, 0)`;
    };
    const step = () => {
      frame = window.requestAnimationFrame(step);
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!held && offset.current !== null) {
        const goal = stopped.current ? 0 : driftSpeed();
        speed += (goal - speed) * Math.min(1, dt * 3.2);
        offset.current += speed * dt;
      }
      paint();
    };
    const start = () => {
      // Fetch every photo as the row comes into view, so none drifts in still blank.
      if (!fetched) {
        fetched = true;
        row.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
      }
      if (!frame) { last = performance.now(); frame = window.requestAnimationFrame(step); }
    };
    const stop = () => { if (frame) window.cancelAnimationFrame(frame); frame = 0; };

    // Drag with a mouse, or swipe sideways with a finger, to look around.
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      held = true;
      moved = 0;
      fling = 0;
      pointerX = event.clientX;
      pointerAt = performance.now();
      el.classList.add('is-held');
      try { el.setPointerCapture(event.pointerId); } catch { /* the pointer is already gone */ }
    };
    const onMove = (event: PointerEvent) => {
      if (!held || offset.current === null) return;
      const now = performance.now();
      const dx = event.clientX - pointerX;
      offset.current -= dx;
      moved += Math.abs(dx);
      fling = 0.7 * fling + 0.3 * (-dx / (Math.max(1, now - pointerAt) / 1000));
      pointerX = event.clientX;
      pointerAt = now;
    };
    const onUp = () => {
      if (!held) return;
      held = false;
      el.classList.remove('is-held');
      if (moved < 4) return;   // a plain click or tap: carry on as before
      // Let go mid-swipe and it carries on for a moment, then settles back to the slow drift.
      speed = performance.now() - pointerAt < 120 ? Math.max(-1400, Math.min(1400, fling)) : 0;
    };

    measure();
    paint();
    const seen = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { rootMargin: '120px 0px' });
    seen.observe(el);
    window.addEventListener('resize', measure);
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);

    return () => {
      stop();
      seen.disconnect();
      window.removeEventListener('resize', measure);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.classList.remove('is-held');
      row.style.transform = '';
    };
  }, [copies]);

  const toggle = () => {
    stopped.current = !stopped.current;
    setPaused(stopped.current);
  };

  const drifting = copies > 1;
  return (
    <>
      <div className={drifting ? 'sh-ribbon is-drifting' : 'sh-ribbon'} ref={root}>
        <ul className="sh-ribbon-track" ref={track}>
          {Array.from({ length: copies }, (_, set) => photos.map((photo, i) => (
            // Only the first set is announced; the repeats are there to keep the row full.
            <li key={`${set}-${photo.src}`} className={i % 2 === 0 ? 'is-arched' : undefined} aria-hidden={set > 0 ? true : undefined}>
              <Image src={photo.src} alt={set > 0 ? '' : photo.alt} fill draggable={false} sizes="(max-width: 759px) 62vw, (max-width: 1480px) 24vw, 348px" style={{ objectFit: 'cover', objectPosition: photo.position ?? 'center' }} />
            </li>
          )))}
        </ul>
      </div>
      {drifting && (
        <div className="sh-wrap sh-ribbon-controls">
          <button type="button" className="sh-ribbon-toggle" onClick={toggle}>
            <span data-icon={paused ? 'play' : 'pause'} aria-hidden="true" />
            {paused ? 'Play the photos' : 'Pause the photos'}
          </button>
        </div>
      )}
    </>
  );
}
