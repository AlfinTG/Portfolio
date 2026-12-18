import { research } from '../data/portfolio';

export default function Research() {
  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-label" data-reveal>
            <b>03 / 04</b> Research &amp; publication
          </p>
        </div>

        <article className="research-card" data-reveal>
          <div>
            <p className="research-label">
              {research.role} · RAMSITA-2026
            </p>
            <h2 id="research-title" className="research-title">
              {research.title}
            </h2>
            <p className="research-note">
              Presented at the 2nd International Conference on Recent Advancement and Modernization in Sustainable Intelligent Technologies
              &amp; Applications, and published in the conference proceedings.
            </p>
            <div className="research-actions">
              <a className="btn btn-primary btn-sm" href={research.paperUrl} target="_blank" rel="noreferrer">
                Read the paper
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <p className="research-badge">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="6.5" r="4.2" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M5.8 10.2L5 14.5l3-1.6 3 1.6-.8-4.3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
                {research.recognition}
              </p>
            </div>
          </div>

          <dl className="research-meta">
            <div>
              <dt>Conference</dt>
              <dd>{research.conference}</dd>
            </div>
            <div>
              <dt>Presented</dt>
              <dd>{research.presented}</dd>
            </div>
            <div>
              <dt>Published</dt>
              <dd>{research.published}</dd>
            </div>
            <div>
              <dt>Proceedings</dt>
              <dd>{research.proceedings}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
