import { events } from '../data/portfolio';
import { Tone } from '../data/portfolio';

const toneClass: Record<Tone, string> = {
  mustard: 'tone-mustard',
  rust: 'tone-rust',
  indigo: 'tone-indigo',
  teal: 'tone-teal',
  plum: 'tone-plum',
  coral: 'tone-coral',
  mint: 'tone-mint',
  lilac: 'tone-lilac',
  sky: 'tone-sky',
  rose: 'tone-rose',
  cream: 'tone-cream',
};

export function Events() {
  return (
    <section id="events" className="section events-section">
      <div className="section-head">
        <div className="section-num">03</div>
        <div>
          <h2 className="section-title">Events &amp; hackathons</h2>
          <p className="section-sub">
            Rooms full of ideas, and real results.
          </p>
        </div>
      </div>

      <p className="events-intro">
        Ten events and competitions so far. Some are finished, one is happening right now — Round 2 of HACKxCRAFT is on
        20–21 December 2026.
      </p>

      <div className="events-grid">
        {events.map((e) => (
          <article key={e.name} className={`event ${toneClass[e.tone]}`}>
            <div className="event-tag">{e.tag}</div>
            <h3 className="event-name">{e.name}</h3>
            <p className="event-detail">{e.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
