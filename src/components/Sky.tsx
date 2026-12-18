import { useMemo } from 'react';

/**
 * Deterministic star field. Each star gets a fixed position from a small seeded
 * generator so it never jumps between renders. Twinkling is a pure opacity CSS
 * animation, switched off by prefers-reduced-motion.
 */
function makeStars(seed: number, count: number, width: number, height: number) {
  let s = seed >>> 0;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  return Array.from({ length: count }, (_, i) => {
    const r = 0.45 + rnd() * 1.35;
    return {
      x: +(rnd() * width).toFixed(1),
      y: +(rnd() * height).toFixed(1),
      r: +r.toFixed(2),
      o: +(0.3 + rnd() * 0.55).toFixed(2),
      tw: i % 4 === 0,
      dur: +(3 + rnd() * 4).toFixed(1),
      delay: +(rnd() * 6).toFixed(1),
      warm: rnd() > 0.72,
    };
  });
}

type StarFieldProps = {
  seed?: number;
  count?: number;
  width?: number;
  height?: number;
  className?: string;
};

export function StarField({ seed = 7, count = 110, width = 1440, height = 900, className }: StarFieldProps) {
  const stars = useMemo(() => makeStars(seed, count, width, height), [seed, count, width, height]);
  return (
    <svg
      className={className ?? 'starfield'}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      {stars.map((st, i) => (
        <circle
          key={i}
          cx={st.x}
          cy={st.y}
          r={st.r}
          fill={st.warm ? '#f6d78b' : '#f6eee1'}
          opacity={st.o}
          className={st.tw ? 'star twinkle' : 'star'}
          style={{ ['--t' as string]: `${st.dur}s`, ['--td' as string]: `-${st.delay}s` }}
        />
      ))}
    </svg>
  );
}

/** Approximate lunar phase for a date (0 = new moon, 0.5 = full moon). */
export function getMoonPhase(date: Date) {
  const synodic = 29.530588853;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const days = (date.getTime() - knownNewMoon) / 86400000;
  const cycle = ((days % synodic) + synodic) % synodic;
  const phase = cycle / synodic;
  const names = [
    'New moon',
    'Waxing crescent',
    'First quarter',
    'Waxing gibbous',
    'Full moon',
    'Waning gibbous',
    'Last quarter',
    'Waning crescent',
  ];
  const name = names[Math.floor(phase * 8 + 0.5) % 8];
  return { phase, name };
}

/** Small moon glyph drawn from the current phase. Decorative; pair it with the phase name. */
export function MoonGlyph({ phase, size = 17 }: { phase: number; size?: number }) {
  const c = 12;
  const r = 8.5;
  const cos = Math.cos(2 * Math.PI * phase);
  const rx = Math.max(0.01, Math.abs(cos) * r);
  const outer = phase < 0.5 ? 1 : 0;
  const inner = phase < 0.25 || (phase >= 0.5 && phase < 0.75) ? 0 : 1;
  const lit = `M ${c} ${c - r} A ${r} ${r} 0 0 ${outer} ${c} ${c + r} A ${rx} ${r} 0 0 ${inner} ${c} ${c - r} Z`;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx={c} cy={c} r={r} fill="#232a5c" stroke="rgba(246,238,225,0.35)" strokeWidth="0.8" />
      <path d={lit} fill="#f6eee1" />
    </svg>
  );
}
