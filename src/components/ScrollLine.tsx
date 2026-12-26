import { useEffect, useRef } from 'react';
import { useReducedMotionPref } from '../hooks/useMedia';

/**
 * One thin line that grows down the page as the visitor scrolls.
 * It lives in the right gutter, so it leads the eye and never sits behind text.
 * The stroke is one SVG path; a small dot rides its tip.
 */
const LINE_PATH = 'M 52 0 C 88 140, 10 250, 36 420 S 90 630, 30 800 S 14 920, 50 1000';

export default function ScrollLine() {
  const reduced = useReducedMotionPref();
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    let len = 1;
    try {
      len = path.getTotalLength() || 1;
    } catch {
      len = 1;
    }
    path.style.strokeDasharray = `${len}`;

    if (reduced) {
      path.style.strokeDashoffset = '0';
      if (dotRef.current) dotRef.current.style.opacity = '0';
      return;
    }

    let raf = 0;
    let last = -1;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      if (Math.abs(p - last) < 0.0006) return;
      last = p;

      path.style.strokeDashoffset = String(len * (1 - p));

      const dot = dotRef.current;
      const ctm = path.getScreenCTM();
      if (dot && ctm) {
        const pt = path.getPointAtLength(len * p);
        const sp = new DOMPoint(pt.x, pt.y).matrixTransform(ctm);
        dot.style.transform = `translate3d(${sp.x.toFixed(1)}px, ${sp.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        dot.style.opacity = p > 0.004 && p < 0.994 ? '1' : '0';
      }
      if (wrapRef.current) wrapRef.current.classList.toggle('is-live', p > 0.004);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div className="scroll-line" ref={wrapRef} aria-hidden="true">
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" focusable="false">
        <path
          ref={pathRef}
          d={LINE_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="scroll-line-dot" ref={dotRef} />
    </div>
  );
}
