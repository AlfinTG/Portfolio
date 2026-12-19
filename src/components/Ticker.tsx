const items = [
  'Hotspot 311 — 5th at SYNAPSE AI',
  'SIFT — 104 tests, 99.28% accuracy',
  'HotelPro — MERN hotel product, 89 tests',
  'Paper published — RAMSITA-2026',
  'HACKxCRAFT Round 2 · 20–21 Dec 2026',
  'Pitch sites for three Indore businesses',
  'Article in YouThinkistan',
  'REALMS 2.0 · IND-03 XR training',
  'SignalIQ — 21 + 24 tests passing',
];

/** A strip of real wins and work in progress between the hero and the project list. */
export default function Ticker() {
  const group = (hidden: boolean) => (
    <div className="ticker-group" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span className="ticker-item" key={item}>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div className="ticker" role="marquee" aria-label="Recent work and wins">
      <div className="ticker-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
