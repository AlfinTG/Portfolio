import { useEffect, useState } from 'react';
import { navItems, profile } from '../data/portfolio';
import { useSmoothScroll, useScrollLock } from '../hooks/smoothScroll';

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('about');
  const { scrollTo } = useSmoothScroll();
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['about', 'work', 'skills', 'research', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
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
    // Wait one tick so the scroll lock is released before scrolling.
    if (wasOpen) window.setTimeout(() => scrollTo(`#${id}`, { offset: -76 }), 80);
    else scrollTo(`#${id}`, { offset: -76 });
  };

  return (
    <>
      <header className={`header${scrolled || open ? ' scrolled' : ''}`}>
        <div className="wrap header-inner">
          <a
            href="#about"
            className="brand"
            aria-label="Alfin Tom George — back to top"
            onClick={(e) => {
              e.preventDefault();
              go('about');
            }}
          >
            <span className="brand-mark" aria-hidden="true">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
                <path d="M15.5 3.6a8.6 8.6 0 1 0 4.9 13.2 7 7 0 0 1-4.9-13.2z" fill="currentColor" />
                <circle cx="17.6" cy="6.4" r="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className="brand-name">
              Alfin <span>Tom George</span>
            </span>
          </a>

          <nav className="nav-pill" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link${active === item.id ? ' active' : ''}`}
                aria-current={active === item.id ? 'true' : undefined}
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
            <a className="btn btn-primary btn-sm" href={`mailto:${profile.email}`}>
              Email me <ArrowUpRight />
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
        <a
          className="btn btn-primary"
          href={`mailto:${profile.email}`}
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        >
          Email me <ArrowUpRight />
        </a>
      </div>
    </>
  );
}
