import { useEffect, useState } from 'react';
import { navItems, profile } from '../data/portfolio';
import { useSmoothScroll, useScrollLock } from '../hooks/smoothScroll';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    const wasOpen = open;
    setOpen(false);
    // One tick so the scroll lock is released before scrolling.
    if (wasOpen) window.setTimeout(() => scrollTo(`#${id}`, { offset: -70 }), 80);
    else scrollTo(`#${id}`, { offset: -70 });
  };

  return (
    <>
      <header className={`header${scrolled || open ? ' scrolled' : ''}`}>
        <div className="wrap header-inner">
          <a
            href="#top"
            className="brand"
            aria-label="Alfin Tom George — back to top"
            onClick={(e) => {
              e.preventDefault();
              go('top');
            }}
          >
            Alfin
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-tag" aria-hidden="true">
              in Indore
            </span>
          </a>

          <nav className="nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-right">
            <a className="btn btn-ink btn-sm header-cta" href={`mailto:${profile.email}`}>
              Say hi
            </a>
            <button
              type="button"
              className={`menu-btn${open ? ' open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu${open ? ' open' : ''}`} aria-hidden={!open}>
        {navItems.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="m-link"
            tabIndex={open ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              go(item.id);
            }}
          >
            <i>0{i + 1}</i>
            {item.label}
          </a>
        ))}
        <a className="btn btn-ink" href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
          Say hi
        </a>
      </div>
    </>
  );
}
