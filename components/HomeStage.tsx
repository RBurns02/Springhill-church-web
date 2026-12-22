import Link from 'next/link';
import { NextServiceLine } from '@/components/NextService';

// One still photograph fills the top of the home page. It is saved in two shapes, a wide one
// for computers and a tall one for phones and upright tablets, each at two sizes.
// To change the photo, see "The photo at the top of the home page" in docs/SITE-MAINTENANCE.md.
const PHOTO = {
  alt: 'A man lifts both arms wide in worship during a service at Springhill, with the church family around him',
  wide: '/photography/hero/home-wide-1600.webp 1600w, /photography/hero/home-wide-2400.webp 2400w',
  tall: '/photography/hero/home-tall-1200.webp 1200w, /photography/hero/home-tall-1800.webp 1800w',
  fallback: '/photography/hero/home-wide-1600.webp',
};
// Keep in step with the "tall screens" rules in app/spc-stage.css.
const TALL_SCREEN = '(max-width: 759px), (max-aspect-ratio: 6/5)';

type Action = { text: string; href: string };

export default function HomeStage({ lines, description, primary, secondary }: {
  lines: string[]; description: string; primary: Action; secondary: Action;
}) {
  return (
    <section className="sh-stage" aria-labelledby="sh-stage-title">
      <picture className="sh-stage-photo">
        <source media={TALL_SCREEN} srcSet={PHOTO.tall} sizes="100vw" width={1800} height={1883} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PHOTO.fallback} srcSet={PHOTO.wide} sizes="100vw" alt={PHOTO.alt} width={2400} height={1500} decoding="async" fetchPriority="high" />
      </picture>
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
          </div>
        </div>
      </div>
    </section>
  );
}
