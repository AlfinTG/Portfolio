import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { StrokeDraw } from './DrawOnScroll';
import { TypeText } from './TypeText';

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

export default function Hero() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="top" className="hero" aria-label="Intro">
      <div className="hero-dots" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div>
          <span className="hero-hey">
            <TypeText text="B.Tech CSE · Indore" speed={16} />
          </span>
          <div className="hero-name-row" data-reveal style={{ ['--d' as string]: '40ms' }}>
            <img
              className="hero-portrait"
              src={`${import.meta.env.BASE_URL}alfin-portrait.jpg`}
              alt="Alfin Tom George"
              width={88}
              height={88}
              loading="eager"
              decoding="async"
            />
            <h1>
              <TypeText text="Alfin Tom George." speed={32} pointer />
            </h1>
          </div>
          <StrokeDraw
            className="squiggle"
            viewBox="0 0 230 18"
            path="M4 11 C 28 3, 48 16, 76 9 S 124 3, 150 10 S 194 15, 226 7"
            duration={900}
            data-reveal
            style={{ ['--d' as string]: '120ms' }}
          />

          <p className="hero-intro" style={{ ['--d' as string]: '170ms' }}>
            <TypeText text="Second-year Computer Science student. I write first and build after: a first-author paper, articles on AI and teaching, and civic tools I put together late at night at my hostel desk. My rule is simple — show the evidence, explain it clearly, and keep the facts honest." speed={8} />
          </p>

          <ul className="hero-lines" style={{ ['--d' as string]: '230ms' }} aria-label="In short">
            {profile.lines.map((line) => (
              <li key={line}>
                <TypeText text={line} speed={12} />
              </li>
            ))}
          </ul>

          <div className="hero-actions" data-reveal style={{ ['--d' as string]: '290ms' }}>
            <a
              className="btn btn-ink"
              href="#writing"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#writing', { offset: -70 });
              }}
            >
              Read the paper <ArrowDown />
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me <ArrowUpRight />
            </a>
          </div>

          <p className="hero-hand-note" data-reveal style={{ ['--d' as string]: '340ms' }}>
            scroll on — the work is below <ArrowDown />
          </p>
        </div>

        <div className="collage" data-reveal style={{ ['--d' as string]: '200ms' }}>
          <span className="place-tag">
            <PinIcon /> at my desk in Indore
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
