import { events } from '../data/portfolio';
import { CircledNum, StrokeDraw } from './DrawOnScroll';
import { TypeText } from './TypeText';

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2l2.1 5.4L18 9.5l-5.9 2.1L10 17l-2.1-5.4L2 9.5l5.9-2.1L10 2z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Events() {
  return (
    <section id="events" className="section band-mustard" aria-labelledby="events-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            <CircledNum n="03" /> Events &amp; hackathons
          </p>
          <h2 id="events-title" className="sec-title" style={{ ['--d' as string]: '60ms' }}>
            <TypeText text="Rooms full of ideas, and real results." speed={58} pointer />
          </h2>
          <StrokeDraw className="sec-draw" viewBox="0 0 240 24" path="M2 13 C 38 5, 82 21, 122 11 S 182 3, 238 13" duration={900} />
          <p className="sec-note" style={{ ['--d' as string]: '120ms' }}>
            <TypeText text="Ten events and competitions so far. Some are finished, one is happening right now — Round 2 of HACKxCRAFT is on 20–21 December 2026." speed={24} mode="lines" />
          </p>
        </div>

        <div className="event-grid">
          {events.map((e, i) => (
            <article key={e.name} className={`event tilt-card tone-${e.tone}`} data-reveal style={{ ['--d' as string]: `${i * 45}ms` }}>
              <span className="event-tag">{e.tag}</span>
              <h3>{e.name}</h3>
              <p>{e.detail}</p>
            </article>
          ))}
        </div>

        <p className="events-note" data-reveal>
          <StarIcon /> Every one of these is real — ask me about any of them.
        </p>
      </div>
    </section>
  );
}
