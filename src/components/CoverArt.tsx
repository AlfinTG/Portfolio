import type { Motif } from '../data/portfolio';

/** Designed abstract cover art for each project. Typographic and geometric only — never fake screenshots. */
export default function CoverArt({ motif }: { motif: Motif }) {
  const blue = '#4D8DFF';
  const ember = '#FF9E4A';
  const green = '#3DDC97';
  const line = '#2A3A52';

  return (
    <svg
      className="cover-art"
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`fade-${motif}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={blue} stopOpacity="0.22" />
          <stop offset="100%" stopColor={blue} stopOpacity="0" />
        </linearGradient>
      </defs>

      {motif === 'map' && (
        <g fill="none" strokeWidth="1.2">
          <circle cx="290" cy="78" r="20" stroke={blue} strokeOpacity="0.9" />
          <circle cx="290" cy="78" r="48" stroke={line} strokeDasharray="3 5" />
          <circle cx="290" cy="78" r="78" stroke={line} strokeOpacity="0.6" />
          <circle cx="290" cy="78" r="110" stroke={line} strokeOpacity="0.35" />
          <path d="M60 196 L138 170 L214 182 L290 78" stroke={blue} strokeOpacity="0.45" strokeDasharray="2 6" />
          <path d="M290 58 a12 12 0 0 1 12 12 c0 9 -12 22 -12 22 s-12 -13 -12 -22 a12 12 0 0 1 12 -12 z" fill={ember} stroke="none" />
          <circle cx="290" cy="70" r="4" fill="#0C1119" />
          <rect x="48" y="44" width="34" height="34" rx="8" stroke={blue} strokeOpacity="0.5" />
          <path d="M56 61 h18 M56 68 h10" stroke={blue} strokeOpacity="0.6" />
        </g>
      )}

      {motif === 'nodes' && (
        <g fill="none" strokeWidth="1.2">
          <path d="M250 60 L316 96 L292 158 L214 150 L196 96 Z" stroke={line} />
          <path d="M250 60 L214 150 M196 96 L316 96 M316 96 L214 150" stroke={blue} strokeOpacity="0.5" />
          <circle cx="250" cy="60" r="6" fill={blue} stroke="none" />
          <circle cx="316" cy="96" r="5" fill="#0C1119" stroke={blue} />
          <circle cx="292" cy="158" r="5" fill="#0C1119" stroke={blue} />
          <circle cx="214" cy="150" r="6" fill={ember} stroke="none" />
          <circle cx="196" cy="96" r="5" fill="#0C1119" stroke={blue} />
          <path d="M40 186 L92 168 L136 178 L186 150" stroke={ember} strokeOpacity="0.6" strokeDasharray="2 5" />
          <rect x="48" y="54" width="66" height="8" rx="4" fill={blue} fillOpacity="0.22" />
          <rect x="48" y="70" width="42" height="8" rx="4" fill={line} />
          <rect x="48" y="86" width="54" height="8" rx="4" fill={line} fillOpacity="0.6" />
        </g>
      )}

      {motif === 'diff' && (
        <g fill="none" strokeWidth="1.2">
          <rect x="236" y="40" width="126" height="170" rx="12" stroke={line} />
          <path d="M254 66 h34" stroke={ember} />
          <rect x="250" y="80" width="86" height="9" rx="4" fill={ember} fillOpacity="0.25" />
          <rect x="250" y="98" width="64" height="9" rx="4" fill={line} />
          <path d="M254 130 h34" stroke={green} />
          <rect x="250" y="144" width="96" height="9" rx="4" fill={green} fillOpacity="0.22" />
          <rect x="250" y="162" width="72" height="9" rx="4" fill={line} />
          <rect x="250" y="180" width="82" height="9" rx="4" fill={line} fillOpacity="0.6" />
          <path d="M44 96 L78 96 L92 82 L112 82" stroke={blue} strokeOpacity="0.7" />
          <circle cx="116" cy="82" r="5" fill={blue} stroke="none" />
          <path d="M44 124 L78 124 L92 138 L126 138" stroke={blue} strokeOpacity="0.35" strokeDasharray="3 5" />
        </g>
      )}

      {motif === 'bars' && (
        <g fill="none" strokeWidth="1.2">
          <path d="M196 196 H356" stroke={line} />
          <rect x="208" y="136" width="18" height="60" rx="5" fill={blue} fillOpacity="0.25" stroke={blue} strokeOpacity="0.5" />
          <rect x="236" y="112" width="18" height="84" rx="5" fill={blue} fillOpacity="0.4" stroke={blue} strokeOpacity="0.7" />
          <rect x="264" y="148" width="18" height="48" rx="5" fill={line} />
          <rect x="292" y="88" width="18" height="108" rx="5" fill={blue} stroke="none" />
          <rect x="320" y="122" width="18" height="74" rx="5" fill={ember} fillOpacity="0.75" stroke="none" />
          <path d="M206 132 L250 102 L286 128 L330 76" stroke={ember} strokeOpacity="0.8" />
          <circle cx="330" cy="76" r="5" fill={ember} stroke="none" />
          <path d="M44 76 h54 M44 92 h34 M44 108 h44" stroke={line} />
          <circle cx="50" cy="146" r="5" fill={green} />
          <path d="M64 146 h46" stroke={green} strokeOpacity="0.5" />
        </g>
      )}

      {motif === 'wave' && (
        <g fill="none" strokeWidth="1.2">
          {Array.from({ length: 23 }).map((_, i) => {
            const h = 10 + Math.abs(Math.sin(i * 0.9) * 34) + (i % 5 === 0 ? 14 : 0);
            const x = 190 + i * 8;
            return (
              <rect
                key={i}
                x={x}
                y={112 - h}
                width="4"
                height={h * 2}
                rx="2"
                fill={i > 7 && i < 14 ? ember : blue}
                fillOpacity={i > 7 && i < 14 ? 0.85 : 0.45}
              />
            );
          })}
          <circle cx="76" cy="112" r="26" stroke={blue} strokeOpacity="0.6" />
          <path d="M68 112 a8 8 0 0 1 8 -8 M76 120 a8 8 0 0 1 -8 -8" stroke={blue} />
          <path d="M48 112 h8 M96 112 h8" stroke={line} />
        </g>
      )}

      {motif === 'pulse' && (
        <g fill="none" strokeWidth="1.2">
          <circle cx="292" cy="118" r="16" fill={blue} fillOpacity="0.2" stroke={blue} />
          <circle cx="292" cy="118" r="38" stroke={blue} strokeOpacity="0.45" strokeDasharray="4 6" />
          <circle cx="292" cy="118" r="64" stroke={line} />
          <circle cx="292" cy="118" r="92" stroke={line} strokeOpacity="0.5" />
          <path d="M270 118 h10 l6 -14 l8 28 l7 -14 h14" stroke={ember} strokeWidth="1.6" />
          <rect x="46" y="150" width="22" height="22" rx="6" fill={ember} fillOpacity="0.85" />
          <path d="M52 156 l4 12 l6 -12" stroke="#0C1119" strokeWidth="1.6" />
          <path d="M80 161 h44 M80 173 h30" stroke={line} />
        </g>
      )}

      {motif === 'docs' && (
        <g fill="none" strokeWidth="1.2">
          <rect x="222" y="64" width="112" height="140" rx="10" stroke={line} />
          <rect x="238" y="48" width="112" height="140" rx="10" fill="#0D131C" stroke={blue} strokeOpacity="0.55" />
          <path d="M256 76 h52 M256 92 h74 M256 108 h60 M256 124 h70" stroke={line} />
          <rect x="256" y="142" width="46" height="10" rx="5" fill={blue} fillOpacity="0.5" />
          <rect x="256" y="160" width="62" height="10" rx="5" fill={line} />
          <circle cx="316" cy="128" r="20" fill="#0A0D12" stroke={green} strokeOpacity="0.8" />
          <path d="M310 128 l4 4 l8 -9" stroke={green} strokeWidth="1.6" />
          <path d="M44 84 h82 M44 100 h56 M44 116 h68" stroke={line} />
          <path d="M44 150 l14 -14 l14 14 l-14 14 z" stroke={ember} strokeOpacity="0.8" />
        </g>
      )}
    </svg>
  );
}
