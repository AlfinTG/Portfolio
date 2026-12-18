import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Project } from '../data/portfolio';
import CoverArt from './CoverArt';
import { useScrollLock } from '../hooks/smoothScroll';

type Props = {
  project: Project;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProjectOverlay({ project, index, total, onClose, onPrev, onNext }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useScrollLock(true);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'Tab' && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onNext, onPrev]);

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return createPortal(
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-dialog-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="panel" ref={panelRef} key={project.id}>
        <div className="panel-hero">
          <div style={{ position: 'absolute', inset: 0, opacity: 0.55, pointerEvents: 'none' }}>
            <CoverArt motif={project.motif} />
          </div>
          <div className="panel-top">
            <span>
              <b>PROJECT</b> {pad(index + 1)} / {pad(total)} · {project.category.toUpperCase()}
            </span>
            <button ref={closeRef} type="button" className="panel-close" onClick={onClose} aria-label="Close project details">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="panel-terminal" aria-hidden="true" style={{ marginTop: 30 }}>
            <div className="cmd">{project.command}</div>
            {project.output.map((line, i) => (
              <div className="out" key={i}>
                <b>→</b> {line}
              </div>
            ))}
          </div>
        </div>

        <div className="panel-body panel-fade" key={project.id}>
          <div>
            <h2 id="project-dialog-title" className="panel-title">
              {project.title}
            </h2>
            <p className="panel-sub">{project.subtitle}</p>
            <p className="panel-text">{project.detail}</p>
          </div>

          <div>
            <h3 className="panel-h">What it does</h3>
            <ul className="panel-points">
              {project.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="panel-span">
            <h3 className="panel-h">Tags</h3>
            <div className="panel-tags">
              {project.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="panel-span panel-actions">
            <a className="btn btn-primary btn-sm" href={project.repo} target="_blank" rel="noreferrer">
              View on GitHub <ArrowUpRight />
            </a>
            {project.demo && (
              <a className="btn btn-ghost btn-sm" href={project.demo} target="_blank" rel="noreferrer">
                Live demo <ArrowUpRight />
              </a>
            )}
            <div className="panel-nav">
              <button type="button" className="icon-btn" onClick={onPrev} aria-label="Previous project">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 3.5L5.5 8l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button type="button" className="icon-btn" onClick={onNext} aria-label="Next project">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
          <p className="panel-hint panel-span">↑ ↓ browse with arrow keys · Esc closes</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
