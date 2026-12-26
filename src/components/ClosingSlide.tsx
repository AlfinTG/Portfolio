import { profile } from '../data/portfolio';

/** Full rust closing slide: one plain question and a small tilted "Let's talk" card. */
export default function ClosingSlide() {
  return (
    <section id="closing" className="closing" aria-labelledby="closing-title">
      <div className="wrap closing-inner">
        <h2 id="closing-title" className="closing-q" data-reveal>
          Got something worth making?
        </h2>
        <a
          className="closing-card"
          href={`mailto:${profile.email}`}
          data-reveam
          style={{ ['--d' as string]: '160ms' }}
          aria-label={`Let’s talk — email ${profile.email}`}
        >
          <span className="closing-card-big">Let’s talk</span>
          <span className="closing-card-small">{profile.email}</span>
        </a>
      </div>
    </section>
  );
}
