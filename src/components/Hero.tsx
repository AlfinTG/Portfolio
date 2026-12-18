import { useEffect, useRef, useState } from 'react';
import { profile, projects } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { useReducedMotionPref } from '../hooks/useMedia';
import { MoonGlyph, StarField, getMoonPhase } from './Sky';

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
function useMagnetic<T extends HTMLElement>(strength = 0.16) {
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

/** Star chart positions for the seven selected projects, in a 460 × 520 view box. */
type ChartPoint = { x: number; y: number; lx: number; ly: number; anchor: 'start' | 'middle' | 'end' };
const chartLayout: Record<string, ChartPoint> = {
  'hotspot-311': { x: 96, y: 148, lx: 114, ly: 166, anchor: 'start' },
  nivara: { x: 224, y: 92, lx: 224, ly: 70, anchor: 'middle' },
  codesentinel: { x: 350, y: 150, lx: 336, ly: 184, anchor: 'end' },
  signaliq: { x: 360, y: 252, lx: 368, ly: 292, anchor: 'start' },
  dayvoice: { x: 282, y: 352, lx: 282, ly: 392, anchor: 'middle' },
  savra: { x: 140, y: 316, lx: 140, ly: 356, anchor: 'middle' },
  'nexus-data-ai': { x: 86, y: 452, lx: 86, ly: 492, anchor: 'middle' },
};
const chartLines: [string, string][] = [
  ['hotspot-311', 'nivara'],
  ['nivara', 'codesentinel'],
  ['codesentinel', 'signaliq'],
  ['signaliq', 'dayvoice'],
  ['dayvoice', 'savra'],
  ['savra', 'hotspot-311'],
  ['dayvoice', 'nexus-data-ai'],
];
const chartDust: [number, number, number][] = [
  [38, 64, 0.9],
  [150, 44, 0.8],
  [306, 52, 1],
  [420, 96, 0.8],
  [428, 200, 0.9],
  [300, 190, 0.7],
  [196, 252, 0.9],
  [60, 268, 0.8],
  [402, 400, 0.9],
  [200, 436, 0.8],
  [318, 468, 0.9],
  [32, 380, 0.8],
  [240, 150, 0.6],
];

function StarChart() {
  return (
    <svg
      className="sky-chart"
      viewBox="0 0 460 520"
      role="img"
      aria-label="A star chart that connects Alfin's seven main projects: Hotspot 311, NIVARA, CodeSentinel, SignalIQ, DayVoice, SAVRA and Nexus Data AI."
    >
      {chartDust.map(([x, y, r], i) => (
        <circle key={i} className="chart-dust" cx={x} cy={y} r={r} />
      ))}

      {/* a quiet moon in the corner */}
      <g>
        <circle cx="406" cy="44" r="12" fill="#f6eee1" opacity="0.92" />
        <circle cx="411" cy="40" r="11" fill="#151b47" />
      </g>

      {/* an orbit around NIVARA */}
      <ellipse className="chart-line orbit" cx="224" cy="92" rx="52" ry="25" transform="rotate(-18 224 92)" />
      <ellipse className="chart-line orbit" cx="140" cy="316" rx="44" ry="44" opacity="0.7" />

      {chartLines.map(([a, b]) => {
        const p = chartLayout[a];
        const q = chartLayout[b];
        return <line key={`${a}-${b}`} className="chart-line" x1={p.x} y1={p.y} x2={q.x} y2={q.y} />;
      })}

      {projects.map((p, i) => {
        const pt = chartLayout[p.id];
        if (!pt) return null;
        const core = i === 1 || i === 4;
        return (
          <g key={p.id}>
            <circle className="chart-glow" cx={pt.x} cy={pt.y} r={core ? 13 : 10} />
            <circle className={core ? 'chart-star core' : i % 2 ? 'chart-star' : 'chart-star alt'} cx={pt.x} cy={pt.y} r={core ? 4 : 3.2} />
            <text className="chart-no" x={pt.lx} y={pt.ly - 19} textAnchor={pt.anchor}>
              {String(i + 1).padStart(2, '0')}
            </text>
            <text className="chart-label" x={pt.lx} y={pt.ly} textAnchor={pt.anchor}>
              {p.title}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function OrbitSystem() {
  return (
    <div className="hero-orbit" aria-hidden="true">
      <svg viewBox="0 0 600 600" focusable="false">
        <defs>
          <radialGradient id="hero-planet" cx="0.34" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#ffd6a6" />
            <stop offset="0.6" stopColor="#f5a86f" />
            <stop offset="1" stopColor="#d9784f" />
          </radialGradient>
          <radialGradient id="hero-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#f5a86f" stopOpacity="0.28" />
            <stop offset="1" stopColor="#f5a86f" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="300" cy="300" r="290" className="orbit-ring" />
        <circle cx="300" cy="300" r="210" className="orbit-ring dashed" />
        <circle cx="300" cy="300" r="130" className="orbit-ring" />

        {/* the ringed planet, resting off the edge of the chart */}
        <circle cx="498" cy="118" r="92" fill="url(#hero-glow)" />
        <circle cx="498" cy="118" r="34" fill="url(#hero-planet)" />
        <ellipse cx="498" cy="118" rx="62" ry="15" fill="none" stroke="#ffe0be" strokeOpacity="0.7" strokeWidth="1.4" transform="rotate(-24 498 118)" />
        <ellipse cx="498" cy="118" rx="74" ry="19" fill="none" stroke="#ffe0be" strokeOpacity="0.25" strokeWidth="1" transform="rotate(-24 498 118)" />

        <g className="orbit-spin">
          <circle cx="300" cy="90" r="6" fill="#a6adff" />
          <circle cx="300" cy="90" r="14" fill="#a6adff" opacity="0.16" />
        </g>
        <g className="orbit-spin reverse">
          <circle cx="300" cy="510" r="4.5" fill="#f6d78b" />
          <circle cx="300" cy="510" r="11" fill="#f6d78b" opacity="0.16" />
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  const time = useIndiaClock();
  const { scrollTo } = useSmoothScroll();
  const reduced = useReducedMotionPref();
  const heroRef = useRef<HTMLElement | null>(null);
  const primaryRef = useMagnetic<HTMLAnchorElement>();
  const secondaryRef = useMagnetic<HTMLAnchorElement>();
  const moon = getMoonPhase(new Date());

  // Subtle scroll parallax: one rAF-throttled listener writing two CSS variables.
  // Transform only. Off for reduced motion. The layers read --sy / --sy-soft in CSS.
  useEffect(() => {
    const el = heroRef.current;
    if (!el || reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.15);
      el.style.setProperty('--sy', `${(y * 0.22).toFixed(1)}px`);
      el.style.setProperty('--sy-soft', `${(y * 0.1).toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section id="about" className="hero" aria-label="About" ref={heroRef}>
      <div className="hero-sky" aria-hidden="true">
        <div className="hero-stars">
          <StarField seed={11} count={120} />
        </div>
        <div className="nebula nebula-a" />
        <div className="nebula nebula-b" />
        <div className="nebula nebula-c" />
        <OrbitSystem />
      </div>

      <div className="wrap hero-inner">
        <div>
          <p className="kicker" data-reveal>
            B.Tech CSE · Second Year · Indore, India
          </p>

          <h1 data-reveal style={{ ['--d' as string]: '70ms' }}>
            I turn complex ideas into clear writing, careful research, and <em>working software.</em>
          </h1>

          <p className="hero-serif" data-reveal style={{ ['--d' as string]: '130ms' }}>
            still learning, still building.
          </p>

          <p className="hero-intro" data-reveal style={{ ['--d' as string]: '190ms' }}>
            I&rsquo;m <strong>Alfin</strong>, a second-year Computer Science student in Indore. Most of my work starts after class,
            at a hostel desk late at night — small civic tools, accessibility prototypes, data apps — and I write each one up so
            the work is easy to follow. I care about clear explanations, honest evidence, and software that actually helps
            someone.
          </p>

          <div className="hero-actions" data-reveal style={{ ['--d' as string]: '250ms' }}>
            <a ref={primaryRef} className="btn btn-primary" href={`mailto:${profile.email}`}>
              Email me <ArrowUpRight />
            </a>
            <a ref={secondaryRef} className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">
              <GithubIcon /> GitHub
            </a>
          </div>

          <div className="starlog" data-reveal style={{ ['--d' as string]: '320ms' }}>
            <div className="starlog-list">
              <span className="starlog-label">Lately</span>
              {profile.currently.map((item, i) => (
                <span className="item" key={item}>
                  {i > 0 ? ' ' : ''}
                  {item}
                </span>
              ))}
            </div>
            <div className="starlog-meta">
              <span className="clock">
                <span className="live-dot" aria-hidden="true" />
                Indore · {time} IST
              </span>
              <span className="moon-meta">
                <MoonGlyph phase={moon.phase} />
                {moon.name}
              </span>
            </div>
          </div>
        </div>

        <figure className="sky-card" data-reveal style={{ ['--d' as string]: '220ms' }}>
          <div className="sky-card-top">
            <span>
              <b>Plate 01</b> · Star atlas
            </span>
            <span>Indore · 22.7° N 75.9° E</span>
          </div>
          <StarChart />
          <figcaption className="sky-card-foot">
            <span>Seven stars, seven projects — all on GitHub.</span>
            <span>Fig. 1</span>
          </figcaption>
        </figure>
      </div>

      <div className="wrap">
        <a
          href="#work"
          className="hero-cue"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#work', { offset: -76 });
          }}
        >
          See the work <ArrowDown />
        </a>
      </div>
    </section>
  );
}
