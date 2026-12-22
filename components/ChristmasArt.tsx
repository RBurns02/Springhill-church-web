// Decorative Christmas artwork. Purely ornamental: everything here is aria-hidden.

const SPRIGS = 44;

export function ChristmasWreath() {
  const sprigs = Array.from({ length: SPRIGS }, (_, i) => {
    const angle = (360 / SPRIGS) * i;
    // Leave a quiet gap at the top for the star.
    if (angle < 14 || angle > 346) return null;
    const tone = i % 3 === 0 ? '#d9c08a' : i % 3 === 1 ? '#7fa78b' : '#a9c4a4';
    return (
      <g key={i} transform={`rotate(${angle} 250 250)`} stroke={tone} strokeWidth="1.15" strokeLinecap="round" fill="none" opacity={i % 3 === 0 ? 0.8 : 0.62}>
        <path d="M250 22c7 6 11 13 12 22" />
        <path d="M250 22c-7 6-11 13-12 22" />
        <path d="M250 16v30" />
        <path d="M250 30c5 3 8 7 9 12M250 30c-5 3-8 7-9 12" />
      </g>
    );
  });
  const berries = [38, 96, 152, 208, 264, 322].map(angle => (
    <g key={angle} transform={`rotate(${angle} 250 250)`}>
      <circle cx="246" cy="33" r="3.6" fill="#a8323f" />
      <circle cx="254.5" cy="36" r="3" fill="#8f2733" />
      <circle cx="249" cy="41" r="2.5" fill="#b9434f" />
    </g>
  ));
  return (
    <div className="spc-xmas-wreath" aria-hidden="true">
      <svg viewBox="0 0 500 500" focusable="false">
        <circle cx="250" cy="250" r="217" fill="none" stroke="rgba(217,192,138,.22)" strokeWidth="1" />
        {sprigs}
        {berries}
      </svg>
      <svg className="spc-xmas-star" viewBox="0 0 80 110" focusable="false">
        <defs>
          <radialGradient id="spc-xmas-glow"><stop offset="0" stopColor="#fff3cf" stopOpacity=".95" /><stop offset=".35" stopColor="#f0d594" stopOpacity=".35" /><stop offset="1" stopColor="#f0d594" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="40" cy="42" r="38" fill="url(#spc-xmas-glow)" />
        <path d="M40 2c1.6 24 4 34 14 40-10 6-12.4 26-14 66-1.6-40-4-60-14-66 10-6 12.4-16 14-40Z" fill="#f6e3ae" />
        <path d="M4 42c18 1.2 28 2.4 36 0 8 2.4 18 1.2 36 0-18-1.2-28-2.4-36 0-8-2.4-18-1.2-36 0Z" fill="#f6e3ae" opacity=".9" />
      </svg>
    </div>
  );
}

export function ChristmasSnow() {
  return <div className="spc-xmas-snow" aria-hidden="true"><i /><i /><i /></div>;
}

function Sprig({ flip = false }: { flip?: boolean }) {
  return (
    <svg className="spc-xmas-sprig" viewBox="0 0 120 24" focusable="false" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M2 12h104" />
        <path d="M30 12c5-5 10-7 16-7M30 12c5 5 10 7 16 7M52 12c5-5 10-7 16-7M52 12c5 5 10 7 16 7M74 12c5-4 9-6 14-6M74 12c5 4 9 6 14 6" />
      </g>
      <circle cx="112" cy="12" r="3.2" fill="#b9434f" />
    </svg>
  );
}

export function ChristmasVerse() {
  return (
    <section className="spc-xmas-verse" aria-label="Christmas scripture">
      <div className="spc-container spc-reveal">
        <div className="spc-xmas-verse-rule"><Sprig /><span aria-hidden="true">✦</span><Sprig flip /></div>
        <blockquote>
          <p>For unto you is born this day in the city of David <em>a Saviour, which is Christ the Lord.</em></p>
          <cite>Luke 2:11</cite>
        </blockquote>
        <p className="spc-xmas-verse-note">Merry Christmas from your Springhill family. Come celebrate the birth of Jesus with us.</p>
      </div>
    </section>
  );
}
