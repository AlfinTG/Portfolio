import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';

function ArrowUpRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 14.5s4.5-4.1 4.5-7.8A4.5 4.5 0 0 0 3.5 6.7c0 3.7 4.5 7.8 4.5 7.8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="8" cy="6.7" r="1.7" fill="currentColor" />
    </svg>
  );
}

const stickers = [
  { text: '5th at SYNAPSE AI', tone: 'mustard' },
  { text: 'paper published · RAMSITA-2026', tone: 'mint' },
  { text: 'HACKxCRAFT · Round 2', tone: 'sky' },
  { text: '3 client sites live', tone: 'rose' },
];

export default function Hero() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="top" className="hero" aria-label="Intro">
      <div className="hero-dots" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div>
          <span className="hero-hey" data-reveal>
            hey, I&rsquo;m
          </span>
          <h1 data-reveal style={{ ['--d' as string]: '60ms' }}>
            Alfin Tom George.
          </h1>
          <svg className="squiggle" viewBox="0 0 230 18" fill="none" aria-hidden="true" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <path d="M4 11 C 28 3, 48 16, 76 9 S 124 3, 150 10 S 194 15, 226 7" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          </svg>

          <p className="hero-intro" data-reveal style={{ ['--d' as string]: '170ms' }}>
            Second-year <strong>Computer Science</strong> student at AITR, Indore. I like taking a real, messy problem — a scam
            text, a dropped complaint, a hotel booking — and building something that actually works. In between I write, present
            papers, and show up at hackathons.
          </p>

          <div className="hero-stickers" data-reveal style={{ ['--d' as string]: '230ms' }}>
            {stickers.map((s) => (
              <span key={s.text} className={`sticker tone-${s.tone}`}>
                {s.text}
              </span>
            ))}
          </div>

          <div className="hero-actions" data-reveal style={{ ['--d' as string]: '290ms' }}>
            <a
              className="btn btn-ink"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#work', { offset: -70 });
              }}
            >
              See my work <ArrowDown />
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me <ArrowUpRight />
            </a>
          </div>

          <p className="hero-hand-note" data-reveal style={{ ['--d' as string]: '340ms' }}>
            scroll on — the good stuff is below <ArrowDown />
          </p>
        </div>

        <div className="collage" data-reveal style={{ ['--d' as string]: '200ms' }}>
          <span className="place-tag">
            <PinIcon /> made in Indore, India
          </span>

          <div className="note-card">
            <div className="note-head">
              <h2>right now</h2>
              <span>Dec 2026</span>
            </div>
            <ul className="note-list">
              {profile.now.map((item, i) => (
                <li key={item.label}>
                  <span className="note-n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="stat-card">
            {profile.stats.map((s) => (
              <div className="stat" key={s.label}>
                <b>{s.n}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
