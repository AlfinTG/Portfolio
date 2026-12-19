import { certifications, education, timeline } from '../data/portfolio';

export default function Journey() {
  return (
    <section id="journey" className="section band-white" aria-labelledby="journey-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            03 — The journey
          </p>
          <h2 id="journey-title" className="sec-title" data-reveal style={{ ['--d' as string]: '60ms' }}>
            How I got here, <em>so far.</em>
          </h2>
          <p className="sec-note" data-reveal style={{ ['--d' as string]: '120ms' }}>
            A short, honest timeline of things that actually happened — plus the certificates and the degree behind them.
          </p>
        </div>

        <div className="journey-grid">
          <ol className="timeline" data-reveal>
            {timeline.map((t) => (
              <li key={t.title} className={`t-item tone-${t.tone}`}>
                <span className="t-when">{t.when}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>

          <aside className="paper-card" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <p className="paper-label">On paper</p>
            <p className="edu-deg">{education.degree}</p>
            <p className="edu-school">
              {education.school}, {education.place}
            </p>
            <p className="edu-meta">
              <span>{education.period}</span>
              <span className="pill">{education.year}</span>
            </p>

            <div className="paper-divider" />

            <p className="paper-label">Certificates &amp; training</p>
            <ul className="cert-list">
              {certifications.map((c) => (
                <li key={c.name}>
                  <span className="name">{c.name}</span>
                  <span className="meta">{c.meta}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
