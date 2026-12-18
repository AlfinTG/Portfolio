import { useMemo, useRef, useState } from 'react';
import { categories, moreProjects, projects, type CategoryId, type Project } from '../data/portfolio';
import CoverArt from './CoverArt';
import ProjectOverlay from './ProjectOverlay';

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<CategoryId>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const openIndex = openId ? visible.findIndex((p) => p.id === openId) : -1;
  const openProject: Project | null = openIndex >= 0 ? visible[openIndex] : null;

  const close = () => {
    setOpenId(null);
    if (openId) {
      window.setTimeout(() => cardRefs.current[openId]?.focus(), 0);
    }
  };
  const step = (dir: number) => {
    if (openIndex < 0) return;
    const next = (openIndex + dir + visible.length) % visible.length;
    setOpenId(visible[next].id);
  };

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-label" data-reveal>
            <b>01 / 04</b> Selected work
          </p>
          <h2 id="work-title" className="sec-title" data-reveal style={{ ['--d' as string]: '70ms' }}>
            Projects I have built and <em>documented.</em>
          </h2>
          <p className="sec-note" data-reveal style={{ ['--d' as string]: '130ms' }}>
            Civic platforms, developer tools, data apps, and accessibility prototypes. Pick a filter, then open a card for the full note
            and the GitHub repository.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by category" data-reveal>
          {categories.map((c) => {
            const count = c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                className="filter-btn"
                aria-pressed={filter === c.id}
                onClick={() => {
                  setFilter(c.id);
                  setOpenId(null);
                }}
              >
                {c.label} <span className="count">{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        <div className="work-grid" key={filter}>
          {visible.map((p, i) => (
            <button
              key={p.id}
              ref={(el) => {
                cardRefs.current[p.id] = el;
              }}
              type="button"
              className="card"
              style={{ ['--d' as string]: `${i * 55}ms` }}
              aria-haspopup="dialog"
              aria-label={`${p.title} — ${p.subtitle}. Open details.`}
              onClick={() => setOpenId(p.id)}
            >
              <div className="card-cover">
                <CoverArt motif={p.motif} />
                <span className="cover-top">
                  <b>{String(i + 1).padStart(2, '0')}</b> {p.category}
                </span>
                <span className="cover-title">{p.title}</span>
                <span className="cover-cmd">
                  <span>$</span> {p.command.replace(/^\$ /, '')}
                </span>
                <span className="chip" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </div>
              <div className="card-body">
                <span className="card-sub">{p.subtitle}</span>
                <span className="card-desc">{p.summary}</span>
                <span className="card-meta">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
              </div>
            </button>
          ))}
        </div>

        {!visible.length && <p className="filter-empty">No projects in this category yet.</p>}

        <div className="more" data-reveal>
          <div className="more-head">
            <h3>More on GitHub</h3>
            <p>Other portfolio projects · all public repositories</p>
          </div>
          <div className="more-list">
            {moreProjects.map((p) => (
              <a key={p.name} className="more-row" href={p.repo} target="_blank" rel="noreferrer">
                <span>
                  <span className="name">{p.name}</span>
                  <span className="note">{p.note}</span>
                </span>
                <span className="go">
                  repo <ArrowUpRight />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {openProject && (
        <ProjectOverlay
          project={openProject}
          index={openIndex}
          total={visible.length}
          onClose={close}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </section>
  );
}
