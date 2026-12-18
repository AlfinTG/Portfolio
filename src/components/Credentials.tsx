import { certifications, education, hackathons } from '../data/portfolio';

export default function Credentials() {
  return (
    <section id="credentials" className="section" aria-labelledby="credentials-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-label" data-reveal>
            <b>04 / 04</b> Education, certifications, hackathons
          </p>
          <h2 id="credentials-title" className="sec-title" data-reveal style={{ ['--d' as string]: '70ms' }}>
            What I&rsquo;ve studied, trained in, and <em>entered.</em>
          </h2>
        </div>

        <div className="cred-grid">
          <div className="cred-col" data-reveal>
            <h3>
              <b>A.</b> Education
            </h3>
            <div className="edu-card">
              <p className="deg">{education.degree}</p>
              <p className="school">
                {education.school}, {education.place}
              </p>
              <p className="meta">
                <span>{education.period}</span>
                <b>{education.year}</b>
              </p>
            </div>
          </div>

          <div className="cred-col" data-reveal style={{ ['--d' as string]: '90ms' }}>
            <h3>
              <b>B.</b> Training &amp; certifications
            </h3>
            <ul className="cred-list">
              {certifications.map((c) => (
                <li key={c.name}>
                  <span className="name">{c.name}</span>
                  <span className="meta">{c.meta}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cred-col" data-reveal style={{ ['--d' as string]: '180ms' }}>
            <h3>
              <b>C.</b> Hackathons &amp; competitions
            </h3>
            <ul className="cred-list">
              {hackathons.map((h) => (
                <li key={h.name}>
                  <span className="name">{h.name}</span>
                  <span className="meta">{h.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
