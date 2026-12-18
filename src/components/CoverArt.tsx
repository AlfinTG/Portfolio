import type { Motif } from '../data/portfolio';

const cream = '#F6EEE1';
const peach = '#F5A86F';
const rose = '#E7A0B4';
const moon = '#A6ADFF';
const gold = '#F6D78B';

/** A small hand-plotted sparkle. */
function spark(x: number, y: number, s: number, fill: string, opacity = 1) {
  const k = s * 0.26;
  return (
    <path
      d={`M ${x} ${y - s} L ${x + k} ${y - k} L ${x + s} ${y} L ${x + k} ${y + k} L ${x} ${y + s} L ${x - k} ${y + k} L ${x - s} ${y} L ${x - k} ${y - k} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

const dust: [number, number, number, number][] = [
  [26, 34, 1, 0.5],
  [62, 76, 0.8, 0.4],
  [116, 30, 1.1, 0.55],
  [168, 58, 0.7, 0.4],
  [212, 26, 0.9, 0.5],
  [262, 42, 0.8, 0.4],
  [330, 30, 1, 0.55],
  [368, 64, 0.9, 0.45],
  [386, 112, 0.7, 0.4],
  [352, 152, 0.8, 0.4],
  [316, 200, 0.7, 0.35],
  [48, 206, 0.8, 0.45],
  [88, 158, 0.6, 0.35],
  [142, 216, 0.7, 0.4],
  [232, 234, 0.8, 0.45],
  [372, 216, 0.9, 0.5],
];

/**
 * Star-chart covers for each project: constellations, orbits, a warm planet.
 * Drawn by hand as SVG geometry — never fake screenshots.
 */
export default function CoverArt({ motif }: { motif: Motif }) {
  const pid = `sky-${motif}`;

  return (
    <svg
      className="cover-art"
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${pid}-planet`} cx="0.34" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFD6A6" />
          <stop offset="0.6" stopColor={peach} />
          <stop offset="1" stopColor="#D9784F" />
        </radialGradient>
        <radialGradient id={`${pid}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={peach} stopOpacity="0.32" />
          <stop offset="1" stopColor={peach} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${pid}-moon`} cx="0.34" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#DCDFFF" />
          <stop offset="0.65" stopColor={moon} />
          <stop offset="1" stopColor="#6C74D6" />
        </radialGradient>
      </defs>

      <g fill={cream}>
        {dust.map(([x, y, r, o], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity={o} />
        ))}
      </g>

      {motif === 'map' && (
        <g>
          <g fill="none">
            <circle cx="300" cy="88" r="104" stroke={cream} strokeOpacity="0.1" />
            <circle cx="300" cy="88" r="70" stroke={cream} strokeOpacity="0.16" strokeDasharray="2 6" />
            <circle cx="300" cy="88" r="40" stroke={cream} strokeOpacity="0.24" strokeDasharray="2 6" />
            <path d="M52 196 L120 176 L176 186 L236 150 L300 88" stroke={cream} strokeOpacity="0.42" strokeLinecap="round" />
          </g>
          <circle cx="300" cy="88" r="64" fill={`url(#${pid}-glow)`} />
          <ellipse cx="300" cy="88" rx="42" ry="10" fill="none" stroke="#FFE0BE" strokeOpacity="0.7" transform="rotate(-22 300 88)" />
          <circle cx="300" cy="88" r="24" fill={`url(#${pid}-planet)`} />
          <circle cx="52" cy="196" r="8" fill={peach} fillOpacity="0.2" />
          <circle cx="52" cy="196" r="3" fill={gold} />
          <circle cx="120" cy="176" r="2.4" fill={cream} />
          <circle cx="176" cy="186" r="2.6" fill={cream} />
          <circle cx="236" cy="150" r="8" fill={peach} fillOpacity="0.16" />
          <circle cx="236" cy="150" r="3" fill={gold} />
          {spark(70, 118, 5, gold, 0.8)}
        </g>
      )}

      {motif === 'nodes' && (
        <g>
          <g fill="none" strokeLinecap="round">
            <path d="M268 52 L344 92 L322 168 L236 172 L210 92 Z" stroke={cream} strokeOpacity="0.4" />
            <path d="M268 52 L236 172 M210 92 L344 92 M344 92 L236 172" stroke={cream} strokeOpacity="0.16" strokeDasharray="2 6" />
            <circle cx="280" cy="112" r="88" stroke={cream} strokeOpacity="0.1" strokeDasharray="2 8" />
            <path d="M44 186 L98 164 L146 176 L192 150" stroke={peach} strokeOpacity="0.55" strokeDasharray="3 6" />
          </g>
          <circle cx="268" cy="52" r="8" fill={peach} fillOpacity="0.2" />
          <circle cx="268" cy="52" r="3.8" fill={peach} />
          <circle cx="344" cy="92" r="2.8" fill={cream} />
          <circle cx="322" cy="168" r="3" fill={rose} />
          <circle cx="236" cy="172" r="3.4" fill={gold} />
          <circle cx="210" cy="92" r="2.6" fill={cream} />
          <circle cx="44" cy="186" r="2.6" fill={gold} />
          <circle cx="98" cy="164" r="2" fill={cream} />
          <circle cx="146" cy="176" r="2.4" fill={moon} />
          <circle cx="192" cy="150" r="2" fill={cream} />
          {spark(132, 92, 5, gold, 0.75)}
        </g>
      )}

      {motif === 'diff' && (
        <g>
          <g fill="none" strokeLinecap="round">
            <ellipse cx="252" cy="118" rx="128" ry="52" stroke={cream} strokeOpacity="0.16" strokeDasharray="2 7" transform="rotate(-18 252 118)" />
            <ellipse cx="252" cy="118" rx="72" ry="28" stroke={cream} strokeOpacity="0.24" strokeDasharray="2 6" transform="rotate(-18 252 118)" />
            <path d="M40 92 C 90 92, 112 64, 160 70" stroke={moon} strokeOpacity="0.55" />
            <path d="M294 150 C 330 176, 352 170, 376 148" stroke={peach} strokeOpacity="0.5" />
          </g>
          <circle cx="252" cy="118" r="66" fill={`url(#${pid}-glow)`} />
          <circle cx="252" cy="118" r="18" fill={`url(#${pid}-planet)`} />
          <circle cx="188" cy="92" r="14" fill={moon} fillOpacity="0.18" />
          <circle cx="188" cy="92" r="6" fill={`url(#${pid}-moon)`} />
          <circle cx="160" cy="70" r="2.8" fill={gold} />
          <circle cx="294" cy="150" r="3" fill={gold} />
          <circle cx="330" cy="118" r="2.2" fill={cream} />
          {spark(322, 196, 5, gold, 0.75)}
        </g>
      )}

      {motif === 'bars' && (
        <g>
          <g fill="none" strokeLinecap="round">
            <path d="M196 196 H372" stroke={cream} strokeOpacity="0.24" />
            <path d="M206 196 V190 M232 196 V168 M258 196 V178 M284 196 V138 M310 196 V150 M336 196 V112 M362 196 V122" stroke={cream} strokeOpacity="0.12" />
            <path d="M44 84 h58 M44 100 h38 M44 116 h48" stroke={cream} strokeOpacity="0.24" />
          </g>
          <circle cx="336" cy="112" r="34" fill={`url(#${pid}-glow)`} />
          <polyline
            points="206,190 232,168 258,178 284,138 310,150 336,112 362,122"
            fill="none"
            stroke={peach}
            strokeOpacity="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="206" cy="190" r="2.4" fill={cream} />
          <circle cx="232" cy="168" r="3" fill={moon} />
          <circle cx="258" cy="178" r="2.2" fill={rose} />
          <circle cx="284" cy="138" r="3.6" fill={cream} />
          <circle cx="310" cy="150" r="2.8" fill={gold} />
          <circle cx="336" cy="112" r="12" fill="none" stroke="#FFE0BE" strokeOpacity="0.5" />
          <circle cx="336" cy="112" r="5.5" fill={peach} />
          <circle cx="362" cy="122" r="3" fill={moon} />
          {spark(62, 168, 6, gold, 0.75)}
        </g>
      )}

      {motif === 'wave' && (
        <g>
          <g fill="none">
            <circle cx="96" cy="112" r="30" stroke={cream} strokeOpacity="0.26" />
            <circle cx="96" cy="112" r="54" stroke={cream} strokeOpacity="0.16" strokeDasharray="2 6" />
            <circle cx="96" cy="112" r="78" stroke={cream} strokeOpacity="0.1" strokeDasharray="3 8" />
          </g>
          <circle cx="96" cy="112" r="46" fill={`url(#${pid}-glow)`} />
          <circle cx="96" cy="112" r="16" fill={`url(#${pid}-moon)`} />
          <path
            d="M188 126 C 200 98, 214 98, 226 126 C 238 154, 252 154, 264 126 C 276 98, 290 98, 302 126 C 314 154, 328 154, 340 126 C 348 108, 360 106, 372 120"
            fill="none"
            stroke={cream}
            strokeOpacity="0.4"
            strokeLinecap="round"
          />
          {[
            [188, 126, 2.6, gold],
            [226, 126, 3.4, peach],
            [264, 126, 2.6, cream],
            [302, 126, 3.4, rose],
            [340, 126, 2.6, cream],
            [372, 120, 3.2, gold],
          ].map(([x, y, r, c], i) => (
            <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} />
          ))}
          <circle cx="302" cy="126" r="9" fill="none" stroke={peach} strokeOpacity="0.4" />
          {spark(340, 190, 5, gold, 0.7)}
        </g>
      )}

      {motif === 'pulse' && (
        <g>
          <g fill="none">
            <circle cx="292" cy="116" r="22" stroke={cream} strokeOpacity="0.42" />
            <circle cx="292" cy="116" r="48" stroke={cream} strokeOpacity="0.24" strokeDasharray="2 6" />
            <circle cx="292" cy="116" r="78" stroke={cream} strokeOpacity="0.14" strokeDasharray="3 8" />
            <circle cx="292" cy="116" r="110" stroke={cream} strokeOpacity="0.08" />
          </g>
          <circle cx="292" cy="116" r="48" fill={`url(#${pid}-glow)`} />
          <circle cx="292" cy="116" r="13" fill={`url(#${pid}-planet)`} />
          <circle cx="292" cy="116" r="6" fill="none" stroke="#FFE9D2" strokeOpacity="0.65" />
          {spark(242, 78, 7, gold, 0.9)}
          {spark(340, 84, 5, rose, 0.9)}
          {spark(334, 162, 6, moon, 0.85)}
          {spark(250, 160, 4, gold, 0.75)}
          {spark(74, 170, 5, gold, 0.6)}
        </g>
      )}

      {motif === 'docs' && (
        <g>
          <g fill="none">
            <rect x="236" y="70" width="120" height="150" rx="12" stroke={cream} strokeOpacity="0.18" transform="rotate(6 296 145)" />
            <rect x="224" y="54" width="120" height="150" rx="12" fill="#121741" stroke={cream} strokeOpacity="0.3" />
            <path d="M248 104 L282 84 L308 108 L290 142 L258 152 Z" stroke={cream} strokeOpacity="0.4" strokeLinejoin="round" />
            <circle cx="290" cy="142" r="26" stroke={peach} strokeOpacity="0.45" strokeDasharray="2 5" />
            <path d="M44 92 h70 M44 108 h48 M44 124 h60" stroke={cream} strokeOpacity="0.24" strokeLinecap="round" />
          </g>
          <circle cx="282" cy="84" r="2.8" fill={gold} />
          <circle cx="308" cy="108" r="2.4" fill={cream} />
          <circle cx="290" cy="142" r="3.4" fill={peach} />
          <circle cx="258" cy="152" r="2.6" fill={moon} />
          <circle cx="248" cy="104" r="2.4" fill={cream} />
          {spark(70, 178, 9, peach, 0.9)}
          {spark(338, 196, 5, gold, 0.7)}
        </g>
      )}
    </svg>
  );
}
