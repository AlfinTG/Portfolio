import { events } from '../data/portfolio';
import { CircledNum } from './DrawOnScroll';

export default function Events() {
  return (
    <section id="events" className="section band-mustard" aria-labelledby="events-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            <CircledNum n="03" /> Events &amp; hackathons
          </p>
          <h2 id="events-title" className="sec-title" data-reveal style={{ ['--d' as string]: '60ms' }}>
            Rooms full of ideas, and real results.
          </h2>
          <p className="sec-note" data-reveal style={{ ['--d' as string]: '120ms' }}>
            Ten events and competitions so far. Some are finished, one is happening right now — Round 2 of HACKxCRAFT is
            on 20–21 December 2026.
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
          Every one of these is real — ask me about any of them.
        </p>
      </div>
    </section>
  );
}
