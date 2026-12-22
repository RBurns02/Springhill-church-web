// Decorative Christmas artwork. Purely ornamental: everything here is aria-hidden.

/** The star that rests above the centre window on the home page through the season. */
export function ChristmasStar() {
  return (
    <svg className="spc-xmas-star" viewBox="0 0 80 110" focusable="false" aria-hidden="true">
      <defs>
        <radialGradient id="spc-xmas-glow"><stop offset="0" stopColor="#fff3cf" stopOpacity=".95" /><stop offset=".35" stopColor="#f0d594" stopOpacity=".35" /><stop offset="1" stopColor="#f0d594" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="40" cy="42" r="38" fill="url(#spc-xmas-glow)" />
      <path d="M40 2c1.6 24 4 34 14 40-10 6-12.4 26-14 66-1.6-40-4-60-14-66 10-6 12.4-16 14-40Z" fill="#f6e3ae" />
      <path d="M4 42c18 1.2 28 2.4 36 0 8 2.4 18 1.2 36 0-18-1.2-28-2.4-36 0-8-2.4-18-1.2-36 0Z" fill="#f6e3ae" opacity=".9" />
    </svg>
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
