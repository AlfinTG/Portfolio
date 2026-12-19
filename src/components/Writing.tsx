import { articles, research } from '../data/portfolio';
import { CircledNum, StrokeDraw } from './DrawOnScroll';
import { TypeText } from './TypeText';

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MedalIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="6.5" r="4.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.8 10.2L5 14.5l3-1.6 3 1.6-.8-4.3" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export default function Writing() {
  return (
    <section id="writing" className="section band-forest" aria-labelledby="writing-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            <CircledNum n="01" /> Writing &amp; research
          </p>
          <h2 id="writing-title" className="sec-title" style={{ ['--d' as string]: '60ms' }}>
            <TypeText text="I write first. Then I build." speed={58} pointer />
          </h2>
          <StrokeDraw className="sec-draw" viewBox="0 0 240 24" path="M2 12 C 40 4, 80 20, 120 10 S 180 2, 238 12" duration={900} />
          <p className="sec-note" style={{ ['--d' as string]: '120ms' }}>
            <TypeText text="Everything here starts on paper: a first-author paper at RAMSITA-2026, an article about AI and teaching, and an essay on quantum machine learning." speed={24} mode="lines" />
          </p>
        </div>

        <article className="research-card tilt-card" data-reveal aria-labelledby="research-title">
          <div className="r-top">
            <span className="r-pill r-pill-solid">{research.role}</span>
            <span className="r-pill">RAMSITA-2026</span>
            <span className="r-pill">Advances in Intelligent Systems Research</span>
          </div>
          <h3 id="research-title">
            <TypeText text={research.title} speed={52} />
          </h3>
          <p className="r-note">
            Presented at the 2nd International Conference on Recent Advancement and Modernization in Sustainable Intelligent
            Technologies &amp; Applications, and published in the conference proceedings. It is my first paper as first author,
            and the one I am proudest of.
          </p>
          <dl className="r-meta">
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
          <div className="r-actions">
            <a className="btn btn-orange" href={research.paperUrl} target="_blank" rel="noreferrer">
              Read the paper <ArrowUpRight />
            </a>
            <span className="r-badge">
              <MedalIcon /> {research.recognition}
            </span>
          </div>
        </article>

        <div className="articles">
          {articles.map((a, i) => (
            <article key={a.title} className="article tilt-card" data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              <span className="article-outlet">{a.outlet}</span>
              <h3>
                <TypeText text={a.title} speed={48} />
              </h3>
              <p className="article-note">{a.note}</p>
              {a.href ? (
                <a className="plink article-foot" href={a.href} target="_blank" rel="noreferrer">
                  Read the article <ArrowUpRight />
                </a>
              ) : (
                <p className="article-note article-foot">Written for the Qiskit Fall Fest 2026 Essay Competition.</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
