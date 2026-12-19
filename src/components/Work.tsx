import { useMemo, useState } from 'react';
import { categories, moreProjects, profile, projects, type CategoryId, type Project } from '../data/portfolio';

function ArrowUpRight() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function numberFor(id: string) {
  return String(projects.findIndex((p) => p.id === id) + 1).padStart(2, '0');
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <article
      className={`pcard tone-${project.tone}`}
      style={{ ['--d' as string]: `${delay}ms` }}
      aria-label={`${project.title} — ${project.kind}`}
    >
      <div className="pcard-top">
        <span className="pcard-n" aria-hidden="true">
          {numberFor(project.id)}
        </span>
        <span className="pcard-kind">{project.kind}</span>
      </div>
      <h3>{project.title}</h3>
      <p className="pcard-blurb">{project.blurb}</p>
      <ul className="pcard-facts">
        {project.facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <div className="pcard-foot">
        <div className="pcard-tags">
          {project.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="pcard-links">
          {project.demo && (
            <a className="plink" href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`}>
              Live <ArrowUpRight />
            </a>
          )}
          <a className="plink plink-ghost" href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
            GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<CategoryId>('all');

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );
  const featured = filter === 'all' ? visible.filter((p) => p.featured) : [];
  const rest = filter === 'all' ? visible.filter((p) => !p.featured) : visible;

  return (
    <section id="work" className="section band-night" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            01 — Selected work
          </p>
          <h2 id="work-title" className="sec-title" data-reveal style={{ ['--d' as string]: '60ms' }}>
            Real projects, <em>real numbers.</em>
          </h2>
          <p className="sec-note" data-reveal style={{ ['--d' as string]: '120ms' }}>
            Things I&rsquo;ve built and shipped, from civic platforms to FinTech. Every card links to the live app or the code.
          </p>
        </div>

        <div className="work-filters" role="group" aria-label="Filter projects by category" data-reveal>
          {categories.map((c) => {
            const count = c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                className="filter-btn"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                {c.label} <span className="count">{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        {featured.length > 0 && (
          <div className="work-feature" key={`feature-${filter}`}>
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} delay={i * 60} />
            ))}
          </div>
        )}

        <div className="work-more" key={`more-${filter}`}>
          {rest.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={i * 50} />
          ))}
        </div>

        {!visible.length && <p className="filter-empty">Nothing in this lane yet — check back soon.</p>}

        <div className="more" data-reveal>
          <div className="more-head">
            <h3>Also on GitHub</h3>
            <p>Smaller side quests, all public</p>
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
          <a className="more-all" href={profile.links.github} target="_blank" rel="noreferrer">
            Every repository on GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
