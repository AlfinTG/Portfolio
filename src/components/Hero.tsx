import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { StrokeDraw } from './DrawOnScroll';
import WordBuild from './WordBuild';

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
          <span className="hero-hey">B.Tech CSE · Indore</span>
          <div className="hero-name-row">
            <img
              className="hero-portrait"
              src={`${import.meta.env.BASE_URL}alfin-portrait.jpg`}
              alt="Alfin Tom George"
              width={88}
              height={88}
              loading="eager"
              decoding="async"
            />
            <WordBuild text="Alfin Tom George." />
          </div>
          <StrokeDraw
            className="squiggle"
            viewBox="0 0 230 18"
            path="M4 11 C 28 3, 48 16, 76 9 S 124 3, 150 10 S 194 15, 226 7"
            duration={900}
            data-reveal
            style={{ ['--d' as string]: '120ms' }}
          />

          <p className="hero-intro">
            I am a second-year Computer Science student in Indore. I write first, then build: a first-author research
            paper, articles about AI and teaching, and civic tools made late at night at my desk. I keep the evidence
            visible and the facts honest.
          </p>

          <ul className="hero-lines" aria-label="In short">
            {profile.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          <div className="hero-actions" data-reveal style={{ ['--d' as string]: '220ms' }}>
            <a
              className="btn btn-ink"
              href="#writing"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#writing', { offset: -70 });
              }}
            >
              Read the paper
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>

          <p className="hero-hand-note" data-reveal style={{ ['--d' as string]: '300ms' }}>
            scroll on — the work is below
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
