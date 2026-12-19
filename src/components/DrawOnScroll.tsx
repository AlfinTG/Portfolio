import { useEffect, useRef, type SVGProps } from 'react';
import { useReducedMotionPref } from '../hooks/useMedia';

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function MousePointer({ size = 22, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 18 28"
      fill="none"
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      <path
        d="M0 0 L0 20 L6 14 L11 24 L15 22 L10 12 L18 12 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="miter"
        fill="none"
      />
      <rect x="12" y="9" width="3" height="3" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

type StrokeProps = {
  path: string;
  viewBox?: string;
  duration?: number;
  delay?: number;
  pointerSize?: number;
} & SVGProps<SVGSVGElement>;

export function StrokeDraw({
  path,
  viewBox = '0 0 240 24',
  duration = 1100,
  delay = 0,
  pointerSize = 22,
  className = '',
  ...rest
}: StrokeProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pointerRef = useRef<SVGGElement>(null);
  const sparkRef = useRef<SVGGElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const reduced = useReducedMotionPref();
  const animated = useRef(false);

  useEffect(() => {
    const el = pathRef.current as SVGPathElement;
    if (!el) return;

    let total = 0;
    try {
      total = el.getTotalLength();
    } catch {
      total = 1;
    }
    if (!Number.isFinite(total) || total <= 0) total = 1;

    if (reduced) {
      el.style.strokeDasharray = `${total}`;
      el.style.strokeDashoffset = '0';
      if (pointerRef.current) pointerRef.current.style.opacity = '0';
      if (sparkRef.current) sparkRef.current.style.opacity = '0';
      return;
    }

    el.style.strokeDasharray = `${total}`;
    el.style.strokeDashoffset = `${total}`;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated.current) {
            animated.current = true;
            start();
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(el);

    function start() {
      const begin = performance.now() + delay;
      let raf = 0;
      const loop = (now: number) => {
        const elapsed = now - begin;
        if (elapsed < 0) {
          raf = requestAnimationFrame(loop);
          return;
        }
        const raw = Math.min(1, elapsed / duration);
        const p = easeOutCubic(raw);
        el.style.strokeDashoffset = String(total * (1 - p));

        const len = total * p;
        const pt = el.getPointAtLength(len);
        const next = el.getPointAtLength(Math.min(total, len + 1));
        const dx = next.x - pt.x;
        const dy = next.y - pt.y;
        const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
        const ux = dx === 0 && dy === 0 ? 1 : dx / Math.hypot(dx, dy || 1);
        const uy = dx === 0 && dy === 0 ? 0 : dy / Math.hypot(dx, dy || 1);

        if (pointerRef.current) {
          pointerRef.current.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${ang})`);
          pointerRef.current.style.opacity = raw < 1 ? '1' : '0';
        }
        if (sparkRef.current) {
          sparkRef.current.setAttribute('transform', `translate(${pt.x - ux * 11} ${pt.y - uy * 11})`);
          sparkRef.current.style.opacity = String(Math.max(0, 1 - raw * 1.35));
        }
        if (ringRef.current) {
          const scale = 1.6 - raw * 0.7;
          ringRef.current.setAttribute('transform', `scale(${scale})`);
          ringRef.current.style.opacity = raw < 0.22 ? String(1 - raw / 0.22) : '0';
        }

        if (raw < 1) {
          raf = requestAnimationFrame(loop);
        } else {
          window.setTimeout(() => {
            if (pointerRef.current) pointerRef.current.style.opacity = '0';
            if (sparkRef.current) sparkRef.current.style.opacity = '0';
          }, 140);
        }
      };
      raf = requestAnimationFrame(loop);
      return () => cancelAnimationFrame(raf);
    }

    return () => observer.disconnect();
  }, [reduced, path, duration, delay]);

  return (
    <svg
      ref={svgRef}
      className={`draw-svg ${className}`}
      viewBox={viewBox}
      aria-hidden="true"
      {...rest}
    >
      <path ref={pathRef} d={path} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <g ref={sparkRef} className="draw-spark" opacity="0">
        <rect x="-1.5" y="-1.5" width="3" height="3" fill="currentColor" />
      </g>
      <g ref={pointerRef} className="draw-pointer" opacity="0">
        <circle ref={ringRef} className="draw-ring" cx="0" cy="0" r="8" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <MousePointer size={pointerSize} />
      </g>
    </svg>
  );
}

export function CircledNum({ n }: { n: string }) {
  return (
    <svg className="circ-num" viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 3 C 28 2, 37 8, 36 19 C 35 30, 28 37, 18 36 C 8 35, 3 28, 4 17 C 5 7, 12 3, 20 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text x="20" y="28" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="22" fontWeight="700" fill="currentColor">
        {n}
      </text>
    </svg>
  );
}

export function Connector({ path, viewBox = '0 0 1000 60', className = '' }: { path?: string; viewBox?: string; className?: string }) {
  const p = path ?? 'M 0 30 C 120 6, 240 54, 360 24 S 600 54, 720 24 S 900 54, 1000 30';
  return <StrokeDraw path={p} viewBox={viewBox} className={`connector ${className}`} duration={1300} pointerSize={18} />;
}
