import { useEffect, useMemo, useRef, useState } from 'react';
import { categories, profile, type CategoryId } from '../data/portfolio';
import { moreProjects, projects, type Project } from '../data/projects';
import { projectDetails, type ProjectDetail } from '../data/projectDetails';
import { CircledNum } from './DrawOnScroll';

function ProjectCard({ project, delay, onOpen }: { project: Project; delay: number; onOpen: (id: string) => void }) {
  const shot = project.screenshots?.[0];
  const [shotOk, setShotOk] = useState(true);
  return (
    <article
      className={`pcard tilt-card tone-${project.tone}`}
      style={{ ['--d' as string]: `${delay}ms` }}
      aria-label={`${project.title} — ${project.kind}`}
      onClick={() => onOpen(project.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project.id);
        }
      }}
    >
      {shot && shotOk && (
        <div className="pcard-shot-frame">
          <img
            className="pcard-shot"
            src={shot.src}
            alt={shot.alt}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            onError={() => setShotOk(false)}
          />
        </div>
      )}
      <div className="pcard-top">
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
        <div className="pcard-links" onClick={(e) => e.stopPropagation()}>
          {project.demo && (
            <a className="plink" href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`}>
              Live
            </a>
          )}
          <a className="plink plink-ghost" href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

function DetailSection({ title, text }: { title: string; text: string }) {
  return (
    <div className="detail-section">
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  );
}

function ProjectModal({ detail, onClose }: { detail: ProjectDetail; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const project = projects.find((p) => p.id === detail.id) ?? moreProjects.find((p) => p.id === detail.id);
  const shots = project?.screenshots ?? [];

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {shots.length > 0 && (
          <div className="modal-shot-frame">
            <img
              className="modal-shot"
              src={shots[0].src}
              alt={shots[0].alt}
              width={1280}
              height={720}
              loading="eager"
              decoding="async"
            />
            {shots[0].caption && <p className="modal-shot-caption">{shots[0].caption}</p>}
          </div>
        )}
        {shots.length > 1 && (
          <div className="modal-shot-gallery">
            {shots.slice(1).map((shot) => (
              <figure key={shot.src} className="modal-shot-figure">
                <img
                  className="modal-shot"
                  src={shot.src}
                  alt={shot.alt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
                {shot.caption && <figcaption>{shot.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}
        <div className="modal-head">
          <div>
            <p className="modal-kicker">Project detail</p>
            <h3 id="modal-title">{detail.title}</h3>
            <p className="modal-one">{detail.oneLine}</p>
          </div>
          <button type="button" className="modal-close" ref={closeRef} onClick={onClose} aria-label="Close project detail">
            Close ✕
          </button>
        </div>

        <dl className="modal-meta">
          <div>
            <dt>Role</dt>
            <dd>{detail.role}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{detail.year}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{detail.status}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{detail.stack.join(' · ')}</dd>
          </div>
        </dl>

        <DetailSection title="The problem" text={detail.problem} />
        <DetailSection title="What I built" text={detail.built} />
        <DetailSection title="How it works" text={detail.how} />
        <DetailSection title="Testing and evidence" text={detail.testing} />
        <DetailSection title="What is not finished" text={detail.unfinished} />
        <DetailSection title="Next step" text={detail.next} />

        <div className="modal-links">
          <a className="plink" href={projects.find((p) => p.id === detail.id)?.repo ?? moreProjects.find((p) => p.id === detail.id)?.repo ?? '#'} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {(projects.find((p) => p.id === detail.id)?.demo || moreProjects.find((p) => p.id === detail.id)?.repo) && projects.find((p) => p.id === detail.id)?.demo && (
            <a className="plink plink-ghost" href={projects.find((p) => p.id === detail.id)?.demo} target="_blank" rel="noreferrer">
              Live app
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<CategoryId>('all');
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );
  const featured = filter === 'all' ? visible.filter((p) => p.featured) : [];
  const rest = filter === 'all' ? visible.filter((p) => !p.featured) : visible;

  // Deep link: #project-sift opens that detail view.
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#project-(.+)$/);
      if (m) setOpenId(m[1]);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const openProject = (id: string) => {
    setOpenId(id);
    window.history.replaceState(null, '', `#project-${id}`);
  };
  const closeProject = () => {
    setOpenId(null);
    if (window.location.hash.startsWith('#project-')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const detail = openId ? projectDetails[openId] : null;

  return (
    <section id="work" className="section band-indigo" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            <CircledNum n="02" /> Things I built
          </p>
          <h2 id="work-title" className="sec-title" data-reveal style={{ ['--d' as string]: '60ms' }}>
            Made to be used, not just demoed.
          </h2>
          <p className="sec-note" data-reveal style={{ ['--d' as string]: '120ms' }}>
            Nine projects, all public on GitHub. Click any card for the problem, what I built, how it works, and the
            evidence. Links go to the live app or the code.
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
              <ProjectCard key={p.id} project={p} delay={i * 60} onOpen={openProject} />
            ))}
          </div>
        )}

        <div className="work-more" key={`more-${filter}`}>
          {rest.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={i * 50} onOpen={openProject} />
          ))}
        </div>

        {!visible.length && <p className="filter-empty">Nothing in this lane yet — check back soon.</p>}

        <div className="more" data-reveal>
          <div className="more-head">
            <h3>Also on GitHub</h3>
            <p>Smaller side quests, all public — click for details</p>
          </div>
          <div className="more-list">
            {moreProjects.map((p) => (
              <button
                key={p.id}
                type="button"
                className="more-row more-row-btn tilt-card"
                onClick={() => openProject(p.id)}
              >
                <span>
                  <span className="name">{p.name}</span>
                  <span className="note">{p.note}</span>
                </span>
                <span className="go">
                  details
                </span>
              </button>
            ))}
          </div>
          <a className="more-all" href={profile.links.github} target="_blank" rel="noreferrer">
            Every repository on GitHub
          </a>
        </div>
      </div>

      {detail && <ProjectModal detail={detail} onClose={closeProject} />}
    </section>
  );
}