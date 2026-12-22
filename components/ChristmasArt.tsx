// Decorative Christmas artwork. Purely ornamental: everything here is aria-hidden.

/** Fine, slow snowfall behind the Christmas scripture. */
function ChristmasSnow() {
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
      <ChristmasSnow />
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
