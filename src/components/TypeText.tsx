import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotionPref } from '../hooks/useMedia';
import { MousePointer } from './DrawOnScroll';

export function TypeText({
  text,
  speed = 24,
  delay = 0,
  className = '',
  pointer = false,
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  pointer?: boolean;
}) {
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(reduced);
  const [phase, setPhase] = useState<'idle' | 'typing' | 'done'>(reduced ? 'done' : 'idle');
  const [typed, setTyped] = useState(reduced ? text : '');

  useLayoutEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && phase === 'idle') setPhase('typing');
      },
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, phase]);

  useEffect(() => {
    if (reduced || phase !== 'typing') return;
    let i = 0;
    let last = performance.now() + delay;
    let raf = 0;
    const tick = (now: number) => {
      if (now < last) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const chars = Math.max(1, Math.floor((now - last) / speed));
      i = Math.min(text.length, i + chars);
      setTyped(text.slice(0, i));
      last = now;
      if (i >= text.length) {
        setPhase('done');
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, text, speed, delay, reduced]);

  // Finish instantly on fast scroll.
  useEffect(() => {
    if (reduced) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    const onScroll = () => {
      const now = performance.now();
      const dy = Math.abs(window.scrollY - lastY);
      const dt = now - lastT;
      if (dy > 50 && dt < 140 && phase === 'typing') {
        setTyped(text);
        setPhase('done');
      }
      lastY = window.scrollY;
      lastT = now;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced, phase, text]);

  return (
    <span ref={ref} className={`type-wrap ${className}`}>
      <span className="type-source">{text}</span>
      {ready && (
        <span className="type-typed" aria-hidden="true">
          {typed}
          {phase !== 'done' && <span className="type-caret" aria-hidden="true" />}
          {phase !== 'done' && pointer && <MousePointer size={16} className="type-pointer" />}
        </span>
      )}
    </span>
  );
}
