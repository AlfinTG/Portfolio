import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotionPref } from '../hooks/useMedia';
import { MousePointer } from './DrawOnScroll';

function splitLines(text: string): string[] {
  if (text.includes('\n')) {
    return text.split('\n').filter((l) => l.trim() !== '');
  }
  const parts = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  if (!parts || parts.length < 2) return [text];
  const lines: string[] = [];
  let buf = '';
  for (const p of parts) {
    const next = (buf + ' ' + p).trim();
    if (buf && next.length > 72) {
      lines.push(buf.trim());
      buf = p.trim();
    } else {
      buf = next;
    }
  }
  if (buf.trim()) lines.push(buf.trim());
  return lines.length ? lines : [text];
}

export function TypeText({
  text,
  speed = 50,
  delay = 0,
  className = '',
  pointer = false,
  mode = 'chars',
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  pointer?: boolean;
  mode?: 'chars' | 'lines';
}) {
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLSpanElement>(null);
  const lines = useMemo(() => splitLines(text), [text]);
  const [phase, setPhase] = useState<'idle' | 'typing' | 'done'>(reduced ? 'done' : 'idle');
  const [typed, setTyped] = useState(reduced ? text : '');
  const [lineCount, setLineCount] = useState(reduced ? lines.length : 0);

  const finish = () => {
    setTyped(text);
    setLineCount(lines.length);
    setPhase('done');
  };

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    const start = () => setPhase((p) => (p === 'idle' ? 'typing' : p));

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) start();
        },
        { threshold: 0, rootMargin: '120px 0px 120px 0px' },
      );
      io.observe(el);
    } else {
      start();
    }

    const onScroll = () => {
      const now = performance.now();
      const lastY = (window as unknown as { __ty?: number }).__ty ?? window.scrollY;
      const lastT = (window as unknown as { __tt?: number }).__tt ?? now;
      const dy = Math.abs(window.scrollY - lastY);
      const dt = now - lastT;
      if (dy > 40 && dt < 160 && phase === 'typing') finish();
      (window as unknown as { __ty?: number }).__ty = window.scrollY;
      (window as unknown as { __tt?: number }).__tt = now;
    };
    const onVisibility = () => {
      if (!document.hidden) start();
    };
    const onHash = () => {
      const sec = el.closest('section');
      if (sec && window.location.hash === `#${sec.id}`) {
        start();
        window.setTimeout(finish, 120);
      }
    };
    const onPrint = () => finish();

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('beforeprint', onPrint);
    onHash();

    const fallbackStart = window.setTimeout(() => start(), 1100);
    const fallbackFinish = window.setTimeout(() => {
      if (phase !== 'done') finish();
    }, 6000);

    const clickFinish = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('a, button')) return;
      if (phase === 'typing') finish();
    };
    window.addEventListener('click', clickFinish, true);

    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('beforeprint', onPrint);
      window.removeEventListener('click', clickFinish, true);
      window.clearTimeout(fallbackStart);
      window.clearTimeout(fallbackFinish);
    };
  }, [reduced, phase, text, lines.length]);

  useEffect(() => {
    if (reduced || phase !== 'typing') return;
    if (mode === 'lines') {
      let idx = 0;
      setLineCount(0);
      const showNext = () => {
        idx += 1;
        setLineCount(idx);
        setTyped(lines.slice(0, idx).join('\n'));
        if (idx < lines.length) {
          const t = window.setTimeout(showNext, 170);
          return t;
        }
        setPhase('done');
        return 0;
      };
      const t0 = window.setTimeout(showNext, delay);
      return () => window.clearTimeout(t0);
    }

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
  }, [phase, text, speed, delay, reduced, mode, lines]);

  const typedText = mode === 'lines' ? lines.slice(0, lineCount).join('\n') : typed;

  return (
    <span ref={ref} className={`type-wrap ${className}`}>
      <span className="type-source">{text}</span>
      {phase !== 'idle' && (
        <span className="type-typed" aria-hidden="true">
          {typedText}
          {phase !== 'done' && <span className="type-caret" aria-hidden="true" />}
          {phase !== 'done' && phase === 'typing' && <span className="type-ring" aria-hidden="true" />}
          {phase !== 'done' && pointer && <MousePointer size={16} className="type-pointer" />}
        </span>
      )}
    </span>
  );
}
