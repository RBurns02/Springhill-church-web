'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { NextServiceLine } from '@/components/NextService';
import { ChristmasSnow, ChristmasStar } from '@/components/ChristmasArt';

// Three tall windows of footage from a Sunday at Springhill. Phones show one window
// with its own longer loop, and never download the other two.
const PHONE = '(max-width: 759px)';
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const WINDOWS = [
  { key: 'worship', video: '/video/hero-worship.mp4', still: '/video/hero-worship.webp' },
  { key: 'word', video: '/video/hero-word.mp4', still: '/video/hero-word.webp', phoneVideo: '/video/hero-phone.mp4', phoneStill: '/video/hero-phone.webp' },
  { key: 'praise', video: '/video/hero-praise.mp4', still: '/video/hero-praise.webp' },
];

type Action = { text: string; href: string };

export default function HomeStage({ lines, description, primary, secondary, christmas = false }: {
  lines: string[]; description: string; primary: Action; secondary: Action; christmas?: boolean;
}) {
  const stage = useRef<HTMLElement>(null);
  const sync = useRef<() => void>(() => {});
  const stopped = useRef(false);
  const [moving, setMoving] = useState(false);   // false until footage is allowed to play
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    // Reduced motion or data saver: the still photos stay, no footage is downloaded.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || saveData) return;

    setMoving(true);
    const phone = window.matchMedia(PHONE);
    const videos = Array.from(el.querySelectorAll<HTMLVideoElement>('video'));
    let onScreen = true;

    sync.current = () => {
      for (const video of videos) {
        if (video.offsetParent === null) { video.pause(); continue; }   // window hidden at this size
        const src = (phone.matches && video.dataset.phone) || video.dataset.wide || '';
        if (video.getAttribute('src') !== src) {
          video.parentElement?.classList.remove('is-live');
          video.setAttribute('src', src);
        }
        video.muted = true;
        if (onScreen && !stopped.current) {
          video.play().catch((error: unknown) => {
            // The browser will not start footage by itself (an iPhone in Low Power Mode, for one).
            // Keep the still photos and offer Play, which works because a tap is allowed to start it.
            if ((error as { name?: string } | null)?.name !== 'NotAllowedError' || stopped.current) return;
            stopped.current = true;
            setPaused(true);
          });
        } else video.pause();
      }
    };

    const onPlaying = (event: Event) => (event.currentTarget as HTMLElement).parentElement?.classList.add('is-live');
    videos.forEach(video => video.addEventListener('playing', onPlaying));
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync.current(); }, { threshold: 0.04 });
    observer.observe(el);
    const onResize = () => sync.current();
    phone.addEventListener('change', onResize);

    // Gentle depth as the opening scrolls away.
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, el.offsetHeight)));
      el.style.setProperty('--stage-p', progress.toFixed(3));
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    sync.current();
    update();

    return () => {
      observer.disconnect();
      phone.removeEventListener('change', onResize);
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      videos.forEach(video => { video.removeEventListener('playing', onPlaying); video.pause(); });
      sync.current = () => {};
    };
  }, []);

  const toggle = () => {
    stopped.current = !stopped.current;
    setPaused(stopped.current);
    sync.current();
  };

  return (
    <section className="sh-stage" ref={stage} aria-labelledby="sh-stage-title">
      <div className="sh-stage-windows" aria-hidden="true">
        {christmas && <ChristmasStar />}
        {WINDOWS.map((item, i) => (
          <div className={`sh-window sh-window--${item.key}`} style={{ '--i': i } as React.CSSProperties} key={item.key}>
            <picture>
              <source media={PHONE} srcSet={item.phoneStill ?? BLANK} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.still} alt="" width={720} height={1280} decoding="async" fetchPriority={item.key === 'word' ? 'high' : 'auto'} />
            </picture>
            <video muted loop playsInline preload="none" tabIndex={-1} data-wide={item.video} data-phone={item.phoneVideo} />
          </div>
        ))}
      </div>
      {christmas && <ChristmasSnow />}
      <div className="sh-stage-scrim" aria-hidden="true" />

      <div className="sh-wrap sh-stage-content">
        <NextServiceLine />
        <h1 id="sh-stage-title" className="sh-stage-title">
          {lines.map((line, i) => (
            <span className="sh-stage-line" style={{ '--l': i } as React.CSSProperties} key={line}><span>{line}</span></span>
          ))}
        </h1>
        <div className="sh-stage-foot">
          <p>{description}</p>
          <div className="sh-stage-actions">
            <Link href={primary.href} className="sh-btn sh-btn--gold">{primary.text}</Link>
            <Link href={secondary.href} className="sh-btn sh-btn--ghost-light">{secondary.text}</Link>
            {moving && (
              <button type="button" className="sh-stage-toggle" onClick={toggle} aria-label={paused ? 'Play background video' : 'Pause background video'}>
                <span data-icon={paused ? 'play' : 'pause'} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
