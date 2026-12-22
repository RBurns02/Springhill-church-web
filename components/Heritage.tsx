// Shared building blocks for the "refined heritage" design. Styles live in app/spc-heritage.css.
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { NextMarker } from '@/components/NextService';

export const mapsUrl = 'https://maps.google.com/?q=1090+Springhill+Road+Wesson+MS+39191';

type Action = { text: string; href: string };

function ActionLink({ action, className }: { action: Action; className: string }) {
  const external = action.href.startsWith('http');
  const inner = <>{action.text} <span aria-hidden="true">{external ? '↗' : '→'}</span></>;
  return external
    ? <a className={className} href={action.href} target="_blank" rel="noopener noreferrer">{inner}</a>
    : <Link className={className} href={action.href}>{inner}</Link>;
}

/** Full-width page header: one dark canvas with the photo fading in from the right. */
export function PageHero({ eyebrow, title, accent, description, image, imageAlt = '', position = 'center', primary, secondary }: {
  eyebrow: string; title: string; accent?: string; description: string;
  image?: string; imageAlt?: string; position?: string; primary?: Action; secondary?: Action;
}) {
  return (
    <section className={image ? 'sh-hero' : 'sh-hero sh-hero--plain'}>
      {image && <div className="sh-hero-photo"><Image src={image} alt={imageAlt} fill priority sizes="(max-width: 820px) 100vw, 60vw" style={{ objectFit: 'cover', objectPosition: position }} /></div>}
      <div className="sh-wrap sh-hero-inner">
        <p className="sh-eyebrow sh-eyebrow--light">{eyebrow}</p>
        <h1>{title}{accent && <> <em>{accent}</em></>}</h1>
        <p className="sh-hero-lede">{description}</p>
        {(primary || secondary) && <div className="sh-actions">
          {primary && <ActionLink action={primary} className="sh-btn sh-btn--gold" />}
          {secondary && <ActionLink action={secondary} className="sh-btn sh-btn--ghost-light" />}
        </div>}
      </div>
    </section>
  );
}

export function Section({ id, tone = 'paper', children, label }: { id?: string; tone?: 'paper' | 'ivory' | 'sand' | 'forest'; children: ReactNode; label?: string }) {
  return <section id={id} aria-label={label} className={`sh-section sh-section--${tone}`}><div className="sh-wrap">{children}</div></section>;
}

export function Heading({ eyebrow, title, accent, lede, center = false, light = false }: { eyebrow: string; title: string; accent?: string; lede?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`sh-heading spc-reveal${center ? ' sh-heading--center' : ''}`}>
      <p className={`sh-eyebrow${light ? ' sh-eyebrow--light' : ''}`}>{eyebrow}</p>
      <h2>{title}{accent && <> <em>{accent}</em></>}</h2>
      {lede && <p className="sh-lede">{lede}</p>}
    </div>
  );
}

/** Arched photo, like a church window, with a fine gold outline set behind it. */
export function ArchPhoto({ src, alt, position = 'center', caption, small = false }: { src: string; alt: string; position?: string; caption?: string; small?: boolean }) {
  return (
    <figure className={`sh-arch spc-reveal${small ? ' sh-arch--small' : ''}`}>
      <div className="sh-arch-frame"><Image src={src} alt={alt} fill sizes="(max-width: 820px) 90vw, 40vw" style={{ objectFit: 'cover', objectPosition: position }} /></div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Split({ children, flip = false }: { children: ReactNode; flip?: boolean }) {
  return <div className={`sh-split${flip ? ' sh-split--flip' : ''}`}>{children}</div>;
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="sh-prose spc-reveal">{children}</div>;
}

/** Numbered cards for short parallel points. */
export function Cards({ items, columns = 4 }: { items: { title: string; copy: string }[]; columns?: 2 | 3 | 4 }) {
  return (
    <div className={`sh-cards sh-cards--${columns}`}>
      {items.map((item, i) => (
        <article className="sh-card spc-reveal" key={item.title}>
          <span className="sh-card-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3>{item.title}</h3>
          <p>{item.copy}</p>
        </article>
      ))}
    </div>
  );
}

export function Lines({ items }: { items: { title: string; copy: string }[] }) {
  return <div className="sh-lines">{items.map(item => <div className="sh-line spc-reveal" key={item.title}><h3>{item.title}</h3><p>{item.copy}</p></div>)}</div>;
}

export function Quote({ children, cite }: { children: ReactNode; cite: string }) {
  return (
    <section className="sh-quote" aria-label={`Scripture: ${cite}`}>
      <blockquote className="sh-wrap spc-reveal">
        <span className="sh-quote-mark" aria-hidden="true">✦</span>
        <p>{children}</p>
        <cite>{cite}</cite>
      </blockquote>
    </section>
  );
}

export function Cta({ eyebrow, title, description, primary, secondary }: { eyebrow: string; title: string; description: string; primary: Action; secondary?: Action }) {
  return (
    <section className="sh-cta">
      <div className="sh-wrap spc-reveal">
        <p className="sh-eyebrow sh-eyebrow--light">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="sh-actions">
          <ActionLink action={primary} className="sh-btn sh-btn--gold" />
          {secondary && <ActionLink action={secondary} className="sh-btn sh-btn--ghost-light" />}
        </div>
      </div>
    </section>
  );
}

/** The weekly schedule. One source so every page shows the same times. */
export function ServiceTimes() {
  return (
    <section className="sh-times" aria-labelledby="sh-times-title">
      <div className="sh-wrap">
        <h2 id="sh-times-title" className="sh-times-title">When we meet</h2>
        <ul className="sh-times-rows">
          <li>
            <span className="sh-times-day">Sunday <NextMarker row="sunday" /></span>
            <span className="sh-times-note">Except the first Sunday of each month</span>
            <strong className="sh-times-hour">10 AM &amp; 6 PM</strong>
          </li>
          <li>
            <span className="sh-times-day">First Sunday <NextMarker row="first-sunday" /></span>
            <span className="sh-times-note">One Friends &amp; Family service</span>
            <strong className="sh-times-hour">2 PM only</strong>
          </li>
          <li>
            <span className="sh-times-day">Wednesday <NextMarker row="wednesday" /></span>
            <span className="sh-times-note">Midweek service</span>
            <strong className="sh-times-hour">7:30 PM</strong>
          </li>
          <li>
            <span className="sh-times-day">Prayer</span>
            <span className="sh-times-note">Often Monday at 7 PM. <Link href="/events">Check the calendar</Link></span>
            <strong className="sh-times-hour">As announced</strong>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: ReactNode; note?: string }[] }) {
  return (
    <div className="sh-faq">
      {items.map(item => (
        <details className="sh-faq-item" key={item.q}>
          <summary><span><span className="sh-faq-q">{item.q}</span>{item.note && <span className="sh-faq-note">{item.note}</span>}</span></summary>
          <div className="sh-faq-a">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
