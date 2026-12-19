import { useEffect, useRef, useState } from 'react';
import { useReducedMotionPref } from '../hooks/useMedia';

const BOOT_LINES = [
  'loading writing…',
  'compiling projects…',
  'mounting events…',
  'starting cursor…',
];

export default function StartScreen({ onStart }: { onStart: () => void }) {
  const reduced = useReducedMotionPref();
  const [phase, setPhase] = useState<'idle' | 'boot' | 'done'>('idle');
  const [lines, setLines] = useState<string[]>([]);
  const timers = useRef<number[]>([]);

  const finish = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setPhase('done');
    const t = window.setTimeout(() => onStart(), reduced ? 80 : 260);
    timers.current.push(t);
  };

  const runBoot = () => {
    if (phase !== 'idle') return;
    if (reduced) {
      finish();
      return;
    }
    setPhase('boot');
    let delay = 120;
    BOOT_LINES.forEach((line) => {
      const t1 = window.setTimeout(() => {
        setLines((prev) => [...prev, line]);
      }, delay);
      timers.current.push(t1);
      const t2 = window.setTimeout(() => {
        setLines((prev) => {
          const next = [...prev];
          next[next.length - 1] = `${line.replace('…', '')}  ✓`;
          return next;
        });
      }, delay + 260);
      timers.current.push(t2);
      delay += 320;
    });
    const tEnd = window.setTimeout(() => finish(), delay + 180);
    timers.current.push(tEnd);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && phase === 'idle') {
        e.preventDefault();
        runBoot();
      }
      if (e.key === 'Escape' && phase === 'boot') {
        finish();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, reduced]);

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div className={`start-screen${phase === 'done' ? ' is-done' : ''}`} role="dialog" aria-modal="true" aria-label="Start portfolio">
      <div className="start-terminal" onClick={() => phase === 'boot' && finish()}>
        <div className="start-titlebar">
          <span className="start-dots" aria-hidden="true">
            <i /><i /><i />
          </span>
          <span className="start-title">~ portfolio</span>
        </div>
        <div className="start-body">
          <p className="start-prompt">
            <span className="start-user">alfin@indore</span>
            <span className="start-colon">:</span>
            <span className="start-path">~</span>
            <span className="start-dollar">$</span>
            <span className="start-cmd"> ./start</span>
          </p>
          <p className="start-label">writer / builder · B.Tech CSE</p>
          {lines.map((line, i) => (
            <p key={i} className="start-line">
              {line}
            </p>
          ))}
          {phase === 'idle' && (
            <button type="button" className="start-btn" onClick={runBoot} autoFocus>
              <span className="start-play" aria-hidden="true">▶</span>
              Run portfolio
            </button>
          )}
          {phase === 'boot' && (
            <p className="start-skip">Click anywhere or press Esc to skip</p>
          )}
        </div>
      </div>
      <button type="button" className="start-skip-link" onClick={finish}>
        Skip and view the site
      </button>
    </div>
  );
}
