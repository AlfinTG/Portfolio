import { certifications, chapters, education } from '../data/portfolio';
import { CircledNum, StrokeDraw } from './DrawOnScroll';
import { TypeText } from './TypeText';

export default function Journey() {
  return (
    <section id="journey" className="section band-white" aria-labelledby="journey-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            <CircledNum n="04" /> How it came together
          </p>
          <h2 id="journey-title" className="sec-title" style={{ ['--d' as string]: '60ms' }}>
            <TypeText text="A few things that really happened." speed={58} pointer />
          </h2>
          <StrokeDraw className="sec-draw" viewBox="0 0 240 24" path="M4 12 C 42 4, 80 20, 120 10 S 180 2, 236 12" duration={900} />
          <p className="sec-note" style={{ ['--d' as string]: '120ms' }}>
            <TypeText text="In the order they happened: a degree, a paper, a publication, a hackathon, and a lot of practice in between. And on the right, the record sheet behind it all." speed={24} mode="lines" />
          </p>
        </div>

        <div className="journey-grid">
          <ol className="chapters" data-reveal>
            {chapters.map((t) => (
              <li key={t.title} className="chapter">
                <span className="chapter-when">{t.when}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>

          <aside className="record-card tilt-card" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <p className="record-label">Degree</p>
            <p className="edu-deg">{education.degree}</p>
            <p className="edu-school">
              {education.school}, {education.place}
            </p>
            <p className="edu-meta">
              <span>{education.period}</span>
              <span className="pill">{education.year}</span>
            </p>

            <div className="record-divider" />

            <p className="record-label">Certificates &amp; training</p>
            <ul className="record-list">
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
