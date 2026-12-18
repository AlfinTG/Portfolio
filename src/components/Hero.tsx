import { useEffect, useRef, useState, type ReactNode } from 'react';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';

function ArrowUpRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.84c.85.004 1.71.115 2.5.337 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12c0-5.52-4.48-10-10-10z" />
    </svg>
  );
}

function useIndiaClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/** Magnetic pull for a button. Small, soft, desktop pointer only. */
function useMagnetic<T extends HTMLElement>(strength = 0.18) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };
    const onLeave = () => {
      el.style.transform = '';
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.style.transform = '';
    };
  }, [strength]);
  return ref;
}

const editorLines: { n: number; jsx: ReactNode }[] = [
  {
    n: 1,
    jsx: (
      <>
        <span className="tok-prompt">$</span> <span className="tok-cmd">whoami</span>
      </>
    ),
  },
  {
    n: 2,
    jsx: <span className="tok-ok">alfin tom george — b.tech cse, second year</span>,
  },
  { n: 3, jsx: <span className="tok-dim">&nbsp;</span> },
  {
    n: 4,
    jsx: (
      <>
        <span className="tok-key">const</span> <span className="tok-val">focus</span> ={' '}
        <span className="tok-str">[research, writing, documentation]</span>
      </>
    ),
  },
  {
    n: 5,
    jsx: (
      <>
        <span className="tok-key">const</span> <span className="tok-val">builds</span> ={' '}
        <span className="tok-str">[civic, accessibility, ai workflows]</span>
      </>
    ),
  },
  { n: 6, jsx: <span className="tok-dim">&nbsp;</span> },
  {
    n: 7,
    jsx: (
      <>
        <span className="tok-prompt">$</span> <span className="tok-cmd">cat status.txt</span>
      </>
    ),
  },
  {
    n: 8,
    jsx: <span className="tok-ember" style={{ color: 'var(--ember)' }}>open to part-time work alongside studies</span>,
  },
  {
    n: 9,
    jsx: (
      <>
        <span className="tok-prompt">$</span> <span className="tok-cmd">cat currently.txt</span>
      </>
    ),
  },
  {
    n: 10,
    jsx: (
      <>
        <span className="tok-val">GATE 2028 prep</span> <span className="tok-dim">·</span>{' '}
        <span className="tok-val">CS50</span> <span className="tok-dim">·</span>{' '}
        <span className="tok-val">building projects</span>
        <span className="caret" aria-hidden="true" />
      </>
    ),
  },
];

export default function Hero() {
  const time = useIndiaClock();
  const { scrollTo } = useSmoothScroll();
  const primaryRef = useMagnetic<HTMLAnchorElement>();
  const secondaryRef = useMagnetic<HTMLAnchorElement>();

  return (
    <section id="about" className="hero" aria-label="About">
      <div className="blueprint" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="wrap hero-inner">
        <div>
          <p className="kicker" data-reveal>
            B.Tech CSE · Second Year · Indore, India
          </p>

          <h1 data-reveal style={{ ['--d' as string]: '70ms' }}>
            I turn complex ideas into clear writing, careful research, and <span className="ember">working software.</span>
          </h1>

          <p className="hero-serif" data-reveal style={{ ['--d' as string]: '140ms' }}>
            still learning, still building.
          </p>

          <p className="hero-intro" data-reveal style={{ ['--d' as string]: '200ms' }}>
            I&rsquo;m <strong>Alfin</strong>, a second-year Computer Science student in Indore. I build and document projects across civic
            technology, accessibility, productivity, and AI-enabled workflows. I like turning dense ideas into reports, presentations,
            and step-by-step explanations that people can actually use.
          </p>

          <div className="hero-actions" data-reveal style={{ ['--d' as string]: '260ms' }}>
            <a ref={primaryRef} className="btn btn-primary" href={`mailto:${profile.email}`}>
              Email me <ArrowUpRight />
            </a>
            <a ref={secondaryRef} className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">
              <GithubIcon /> GitHub
            </a>
          </div>

          <div className="currently" data-reveal style={{ ['--d' as string]: '330ms' }}>
            <div className="currently-list">
              <span className="currently-label">CURRENTLY</span>
              {profile.currently.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <span className="clock">
              <span className="live-dot" aria-hidden="true" />
              Indore, India · {time} IST
            </span>
          </div>
        </div>

        <div
          className="editor"
          data-reveal
          style={{ ['--d' as string]: '180ms' }}
          role="img"
          aria-label="A terminal showing Alfin's profile: B.Tech CSE second year, focus on research, writing and documentation, open to part-time work alongside studies."
        >
          <div className="editor-bar" aria-hidden="true">
            <span className="editor-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="editor-tab">alfin.sh</span>
            <span style={{ marginLeft: 'auto' }}>bash</span>
          </div>
          <div className="editor-body" aria-hidden="true">
            {editorLines.map((line) => (
              <div className="editor-line" key={line.n}>
                <span className="editor-ln">{line.n}</span>
                <span>{line.jsx}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 48 }}>
        <a
          href="#work"
          className="to-top"
          style={{ display: 'inline-flex' }}
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#work', { offset: -76 });
          }}
        >
          Selected work <ArrowDown />
        </a>
      </div>
    </section>
  );
}
