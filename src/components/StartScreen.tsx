import { useEffect, useRef, useState } from 'react';

const WORD_A = 'Alfin';
const WORD_B = 'Tom George';

type Phase = 'dot' | 'flood' | 'melt';

/**
 * Opening: paper, one rust dot, the dot grows into a small mark,
 * the name builds letter by letter with a spring, then a rust circle
 * floods the screen and melts away into the hero.
 */
export default function StartScreen({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('dot');
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  // Full timeline. Runs once on mount.
  useEffect(() => {
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    at(1560, () => setPhase('flood'));
    at(1900, onReveal);
    at(2060, () => setPhase('melt'));
    at(2620, onDone);
    return () => {
      clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skip = () => {
    if (phase !== 'dot') return;
    clear();
    setPhase('flood');
    timers.current.push(window.setTimeout(onReveal, 260));
    timers.current.push(window.setTimeout(() => setPhase('melt'), 420));
    timers.current.push(window.setTimeout(onDone, 960));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault();
        skip();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const letters = (word: string, offset: number) =>
    Array.from(word).map((ch, i) => (
      <span className="intro-letter" key={i} style={{ ['--i' as string]: String(offset + i) }}>
        {ch === ' ' ? '\u00A0' : ch}
      </span>
    ));

  return (
    <div className={`intro phase-${phase}`} onClick={skip}>
      <div className="intro-paper" aria-hidden="true">
        <div className="intro-stage">
          <svg className="intro-mark" viewBox="0 0 72 72" aria-hidden="true" focusable="false">
            <circle className="intro-ring" cx="36" cy="36" r="30" />
            <circle className="intro-core" cx="36" cy="36" r="8" />
          </svg>
          <p className="intro-word" aria-label="Alfin Tom George">
            <span className="intro-line" aria-hidden="true">
              {letters(WORD_A, 0)}
            </span>
            <span className="intro-line intro-line-two" aria-hidden="true">
              {letters(WORD_B, WORD_A.length + 1.6)}
            </span>
          </p>
        </div>
      </div>
      <div className="intro-flood" aria-hidden="true" />
      <button type="button" className="intro-skip" onClick={skip}>
        Skip intro
      </button>
    </div>
  );
}
