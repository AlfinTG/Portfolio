import { clientWork } from '../data/portfolio';

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Clients() {
  return (
    <section id="clients" className="section band-sage" aria-labelledby="clients-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            05 — Client work
          </p>
          <h2 id="clients-title" className="sec-title" data-reveal style={{ ['--d' as string]: '60ms' }}>
            Pitch sites for <em>Indore businesses.</em>
          </h2>
          <p className="sec-note" data-reveal style={{ ['--d' as string]: '120ms' }}>
            I designed and built website pitches for three local businesses in my city. All three are live — go and take a
            look.
          </p>
        </div>

        <div className="client-grid">
          {clientWork.map((c, i) => (
            <article key={c.name} className={`client tone-${c.tone}`} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
              <div className="client-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="client-url">{c.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
              </div>
              <div className="client-body">
                <span className="client-mark" aria-hidden="true">
                  {c.name.charAt(0)}
                </span>
                <h3>{c.name}</h3>
                <p className="client-note">{c.note}</p>
                <a className="plink client-foot" href={c.url} target="_blank" rel="noreferrer" aria-label={`Open ${c.name} site in a new tab`}>
                  Open site <ArrowUpRight />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="clients-note" data-reveal>
          each one opens in a new tab — they are quick.
        </p>
      </div>
    </section>
  );
}
