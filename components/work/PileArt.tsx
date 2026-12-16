import type { CaseSlug } from '../../lib/content/cases';

/**
 * One abstract drawing per pile, after the name each system was given, drawn
 * in the site's own inks: paper, toner, ballpoint, stamp red and carbon.
 */

const PEN = 'var(--color-ballpoint)';
const INK = 'var(--color-toner)';
const RED = 'var(--color-stamp)';
const RULE = 'var(--color-carbon)';
const SHEET = '#F8F8F5';

/** Argus Panoptes, the hundred-eyed watchman: a fan of sheets, each one watching. */
function Argus() {
  const angles = [-60, -40, -20, 60, 40, 20, 0];
  return (
    <>
      {angles.map((a) => (
        <g key={a} transform={`rotate(${a} 100 128)`}>
          <rect x="91" y="40" width="18" height="82" fill={SHEET} stroke={RULE} strokeWidth="0.8" />
          <path d="M92.5 54 Q100 47 107.5 54 Q100 61 92.5 54 Z" fill="none" stroke={PEN} strokeWidth="1.1" />
          <circle cx="100" cy="54" r={a === 0 ? 2.8 : 2.4} fill={a === 0 ? RED : PEN} />
        </g>
      ))}
    </>
  );
}

/** One bill goes in as a single strip and comes out split into its causes. */
function Prism() {
  return (
    <>
      <path d="M8 50 L90 64" stroke={INK} strokeWidth="7" />
      <path d="M110 18 L70 112 L150 112 Z" fill={SHEET} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <g stroke={PEN} strokeWidth="0.8">
        <path d="M91 64 L130 66" />
        <path d="M92 68 L131 71" />
        <path d="M93 72 L132 76" />
      </g>
      <g strokeWidth="2.2" strokeLinecap="round">
        <path d="M130 66 L194 48" stroke={INK} />
        <path d="M131 69 L194 66" stroke={RULE} />
        <path d="M132 72 L194 84" stroke={PEN} />
        <path d="M133 75 L194 104" stroke={RED} />
      </g>
    </>
  );
}

/** A tasting sheet, ticked in ballpoint, with a glass's red ring on it. */
function Sommelier() {
  const lines = [44, 60, 76, 92];
  const ends = [140, 132, 144, 124];
  return (
    <>
      <g transform="rotate(-5 95 66)">
        <rect x="50" y="10" width="92" height="112" fill={SHEET} stroke={INK} strokeWidth="0.9" />
        <rect x="62" y="22" width="46" height="5" fill={INK} />
        {lines.map((y, i) => (
          <path key={y} d={`M76 ${y} H${ends[i]}`} stroke={INK} strokeWidth="1" />
        ))}
        <g stroke={PEN} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 44 L64 48 L71 38" />
          <path d="M60 60 L64 64 L71 54" />
          <path d="M60 76 L64 80 L71 70" />
          <path d="M58 92 L146 89" />
        </g>
      </g>
      <circle
        cx="130"
        cy="94"
        r="25"
        fill="none"
        stroke={RED}
        strokeWidth="3.4"
        strokeDasharray="70 4 40 3 30"
        opacity="0.75"
      />
      <circle cx="131" cy="93" r="20.5" fill="none" stroke={RED} strokeWidth="0.9" opacity="0.5" />
      <circle cx="158" cy="70" r="2.2" fill={RED} opacity="0.7" />
    </>
  );
}

/** Sarathi, the charioteer: a wheel pressed like a stamp, and the reins. */
function Sarathi() {
  const spokes = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <>
      <g transform="rotate(-8 100 58)" fill="none" stroke={RED}>
        <circle cx="100" cy="58" r="44" strokeWidth="3.4" strokeDasharray="80 3 50 4 90 2" />
        <circle cx="100" cy="58" r="37" strokeWidth="0.9" />
        <circle cx="100" cy="58" r="8" strokeWidth="2.2" />
        {spokes.map((a) => (
          <path key={a} d="M100 50 V21" strokeWidth="1.8" transform={`rotate(${a} 100 58)`} />
        ))}
      </g>
      <g fill="none" stroke={PEN} strokeWidth="1.5" strokeLinecap="round">
        <path d="M8 118 C60 90 130 134 192 100" />
        <path d="M8 125 C62 98 132 141 192 108" />
      </g>
    </>
  );
}

/** A dashboard taken apart and put back as a face, the way Picasso might. */
function Picasso() {
  return (
    <>
      <g fill={SHEET} stroke={INK} strokeWidth="1.1">
        <rect x="40" y="10" width="120" height="40" />
        <rect x="40" y="55" width="58" height="36" />
        <rect x="102" y="55" width="58" height="36" />
        <rect x="40" y="96" width="36" height="26" />
        <rect x="82" y="96" width="36" height="26" />
        <rect x="124" y="96" width="36" height="26" />
      </g>
      <path d="M54 34 Q80 20 108 30" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M118 24 L142 18" stroke={RULE} strokeWidth="1.2" />
      <path d="M56 73 Q69 63 82 73 Q69 83 56 73 Z" fill="none" stroke={PEN} strokeWidth="1.6" />
      <circle cx="69" cy="73" r="4" fill={PEN} />
      <path d="M116 60 L142 82 L122 87" fill="none" stroke={RED} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M58 110 Q100 120 142 106" fill="none" stroke={PEN} strokeWidth="1.8" strokeLinecap="round" />
      <g stroke={RULE} strokeWidth="0.8">
        <path d="M86 103 V117 M92 108 V117 M98 105 V117 M104 110 V117 M110 106 V117" />
      </g>
    </>
  );
}

/** Drafts in orbit around the one standard they have to meet. */
function GravityOs() {
  const sheets = [
    { x: 18, y: 82, r: -20 },
    { x: 170, y: 30, r: 15 },
    { x: 146, y: 76, r: 30 },
    { x: 52, y: 44, r: -10 },
    { x: 150, y: 16, r: 40 },
  ];
  return (
    <>
      <g fill="none" stroke={PEN} strokeWidth="1.2">
        <ellipse cx="100" cy="65" rx="88" ry="32" transform="rotate(-14 100 65)" />
        <ellipse cx="100" cy="65" rx="56" ry="20" transform="rotate(12 100 65)" />
      </g>
      <path d="M152 32 Q130 48 110 60" fill="none" stroke={RULE} strokeWidth="1.2" strokeDasharray="3 4" />
      <circle cx="100" cy="65" r="7" fill={RED} />
      <circle cx="100" cy="65" r="12" fill="none" stroke={RED} strokeWidth="0.8" />
      {sheets.map((p) => (
        <rect
          key={`${p.x}-${p.y}`}
          x={p.x - 7}
          y={p.y - 9}
          width="14"
          height="19"
          fill={SHEET}
          stroke={INK}
          strokeWidth="0.9"
          transform={`rotate(${p.r} ${p.x} ${p.y})`}
        />
      ))}
    </>
  );
}

/** Kubera, treasurer of the gods: invoices on the spike, one passed, one barred. */
function Kubera() {
  return (
    <>
      <ellipse cx="100" cy="121" rx="46" ry="6" fill={SHEET} stroke={INK} strokeWidth="1" />
      <path d="M100 121 V94" stroke={INK} strokeWidth="2.4" />
      <g transform="rotate(-6 100 90)">
        <rect x="50" y="80" width="100" height="22" fill={SHEET} stroke={INK} strokeWidth="0.9" />
        <path d="M60 91 H118" stroke={INK} strokeWidth="1" />
        <path d="M126 91 H140" stroke={RULE} strokeWidth="1" />
      </g>
      <g transform="rotate(5 100 66)">
        <rect x="48" y="56" width="104" height="22" fill={SHEET} stroke={INK} strokeWidth="0.9" />
        <path d="M58 67 H116" stroke={INK} strokeWidth="1" />
        <rect x="124" y="61" width="20" height="12" fill="none" stroke={RED} strokeWidth="1.6" />
        <path d="M124 61 L144 73" stroke={RED} strokeWidth="1.2" />
      </g>
      <g transform="rotate(-3 100 42)">
        <rect x="54" y="32" width="92" height="22" fill={SHEET} stroke={INK} strokeWidth="0.9" />
        <path d="M62 43 H110" stroke={INK} strokeWidth="1" />
        <path d="M122 43 L127 48 L138 35" fill="none" stroke={PEN} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M100 34 V6" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

/** Hestia, keeper of the hearth: the key board, every room's key on its hook. */
function Hestia() {
  const cols = [50, 75, 100, 125, 150];
  const rows = [36, 58, 80, 102];
  const out = new Set(['75-36', '125-36', '50-58', '150-80', '100-102']);
  return (
    <>
      <path d="M100 3 Q109 11 102 20 Q97 13 100 3 Z" fill={RED} />
      <path d="M93 12 Q88 18 96 21" fill="none" stroke={RED} strokeWidth="1.2" />
      <rect x="30" y="24" width="140" height="102" fill={SHEET} stroke={INK} strokeWidth="1.1" />
      {rows.map((y) =>
        cols.map((x) => {
          const key = `${x}-${y}`;
          const red = key === '100-80';
          return (
            <g key={key}>
              <circle cx={x} cy={y} r="1.6" fill={INK} />
              {!out.has(key) && (
                <>
                  <path d={`M${x} ${y} V${y + 7}`} stroke={red ? RED : PEN} strokeWidth="1.1" />
                  <rect x={x - 4} y={y + 7} width="8" height="10" fill={red ? RED : SHEET} stroke={red ? RED : PEN} strokeWidth="1.1" />
                </>
              )}
            </g>
          );
        }),
      )}
    </>
  );
}

/** A blot folded from a bar chart: what a model claims to see, checked against the rows. */
function Rorschach() {
  const bars = [
    { y: 26, w: 34 },
    { y: 38, w: 58 },
    { y: 50, w: 46 },
    { y: 62, w: 72 },
    { y: 74, w: 40 },
    { y: 86, w: 62 },
    { y: 98, w: 28 },
  ];
  return (
    <>
      {bars.map((b, i) => (
        <g key={b.y}>
          <rect x={100 - b.w} y={b.y} width={b.w} height="9" fill={i === 3 ? RED : INK} />
          <rect x="100" y={b.y} width={b.w} height="9" fill={i === 3 ? RED : INK} />
        </g>
      ))}
      <path d="M100 14 V118" stroke={PEN} strokeWidth="1.2" strokeDasharray="2 3" />
      <circle cx="56" cy="20" r="2.5" fill={INK} />
      <circle cx="144" cy="20" r="2.5" fill={INK} />
      <path d="M30 118 H170" stroke={RULE} strokeWidth="0.9" />
    </>
  );
}

/** The auction's hairpin: bids fall as it swells, up to a close it never crosses. */
function Crescendo() {
  const bids = [
    [40, 50],
    [62, 58],
    [84, 63],
    [106, 72],
    [128, 79],
    [150, 88],
  ];
  return (
    <>
      <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round">
        <path d="M18 65 L168 22" />
        <path d="M18 65 L168 108" />
      </g>
      <path
        d={`M${bids.map(([x, y]) => `${x} ${y}`).join(' L')}`}
        fill="none"
        stroke={PEN}
        strokeWidth="1.4"
      />
      {bids.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill={SHEET} stroke={PEN} strokeWidth="1.4" />
      ))}
      <path d="M182 12 V118" stroke={RED} strokeWidth="2.6" />
      <path d="M176 12 H188 M176 118 H188" stroke={RED} strokeWidth="1.4" />
    </>
  );
}

/** A metronome over the belt: one beat, one count. */
function Metronome() {
  const boxes = [20, 48, 108, 140, 168];
  return (
    <>
      <path d="M100 8 L128 86 H72 Z" fill={SHEET} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M100 76 L120 20" stroke={PEN} strokeWidth="1.8" strokeLinecap="round" />
      <rect x="110" y="40" width="9" height="7" fill={PEN} transform="rotate(20 114 43)" />
      <path d="M100 76 L80 20" stroke={RULE} strokeWidth="0.8" strokeDasharray="2 3" />
      <path d="M6 112 H194" stroke={INK} strokeWidth="1.4" />
      <path d="M6 122 H194" stroke={INK} strokeWidth="1.4" />
      {boxes.map((x) => (
        <rect key={x} x={x} y="98" width="18" height="14" fill={SHEET} stroke={INK} strokeWidth="1" />
      ))}
      <path d="M92 92 V126" stroke={RED} strokeWidth="2" strokeDasharray="4 3" />
    </>
  );
}

/** Echo: one example, and every copy it finds, fainter as they go; the decoy struck out. */
function Echo() {
  const copies = [
    { x: 84, o: 0.75 },
    { x: 118, o: 0.5 },
    { x: 152, o: 0.3 },
  ];
  return (
    <>
      <rect x="22" y="38" width="44" height="48" fill="none" stroke={PEN} strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx="44" cy="62" r="16" fill={INK} />
      {copies.map((c) => (
        <circle key={c.x} cx={c.x} cy="62" r="16" fill="none" stroke={INK} strokeWidth="2" opacity={c.o} />
      ))}
      <ellipse cx="118" cy="108" rx="34" ry="8" fill="none" stroke={RULE} strokeWidth="1.4" />
      <path d="M88 100 L148 116 M88 116 L148 100" stroke={RED} strokeWidth="1.8" />
    </>
  );
}

/** Herald: one call, carried out to every platform at once. */
function Herald() {
  const targets = [
    [168, 18],
    [178, 50],
    [176, 82],
    [164, 112],
  ];
  return (
    <>
      <path d="M14 58 H62 L112 30 V100 L62 72 H14 Z" fill={SHEET} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M26 72 V96 H44 V72" fill="none" stroke={INK} strokeWidth="1.1" />
      <g fill="none" stroke={PEN} strokeWidth="1.2" strokeLinecap="round">
        {targets.map(([x, y]) => (
          <path key={y} d={`M118 65 L${x - 12} ${y}`} />
        ))}
      </g>
      {targets.map(([x, y], i) => (
        <rect
          key={x + y}
          x={x - 11}
          y={y - 8}
          width="16"
          height="16"
          fill={SHEET}
          stroke={i === 2 ? RED : INK}
          strokeWidth="1"
        />
      ))}
      <circle cx="118" cy="65" r="3" fill={RED} />
    </>
  );
}

/** Janus, god of doorways: two faces in one door, one looking at the claim, one at its source. */
function Janus() {
  return (
    <>
      <path d="M54 124 V54 Q100 4 146 54 V124" fill={SHEET} stroke={INK} strokeWidth="1.3" />
      <path
        d="M100 30 C88 32 84 44 86 52 L80 60 L86 62 C84 70 88 76 92 78 L90 92 C96 96 100 100 100 106"
        fill="none"
        stroke={PEN}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M100 30 C112 32 116 44 114 52 L120 60 L114 62 C116 70 112 76 108 78 L110 92 C104 96 100 100 100 106"
        fill="none"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="146" cy="96" r="9" fill="none" stroke={RED} strokeWidth="2" />
      <path d="M142 96 L145 99 L151 92" fill="none" stroke={RED} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M40 124 H160" stroke={INK} strokeWidth="1.3" />
    </>
  );
}

/** Daedalus built the labyrinth: a junction drawn as one, with its signal. */
function Daedalus() {
  return (
    <>
      <path
        d="M100 66 H112 V54 H82 V82 H128 V38 H66 V98 H144 V22 H50 V114 H160"
        fill="none"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="miter"
      />
      <path d="M160 114 H194" stroke={PEN} strokeWidth="2.6" strokeDasharray="5 4" />
      <path d="M6 114 H50" stroke={PEN} strokeWidth="2.6" strokeDasharray="5 4" />
      <rect x="172" y="70" width="12" height="30" fill={SHEET} stroke={INK} strokeWidth="1" />
      <circle cx="178" cy="78" r="3.4" fill={RED} />
      <circle cx="178" cy="91" r="3.4" fill="none" stroke={RULE} strokeWidth="1" />
    </>
  );
}

/** Atlas holds it all up: the floor's grid, a pallet to a place, the transfer point kept clear. */
function Atlas() {
  const filled = new Set(['1-0', '3-0', '0-1', '2-1', '4-2', '1-3', '2-3', '3-4', '0-4']);
  return (
    <>
      <path d="M40 34 Q100 -6 160 34" fill="none" stroke={PEN} strokeWidth="1.4" />
      <path d="M58 22 Q100 2 142 22" fill="none" stroke={PEN} strokeWidth="0.8" />
      <g transform="translate(55 36)">
        {[0, 1, 2, 3, 4].map((r) =>
          [0, 1, 2, 3, 4].map((c) => {
            const key = `${c}-${r}`;
            const a1 = c === 0 && r === 0;
            return (
              <rect
                key={key}
                x={c * 18}
                y={r * 18}
                width="16"
                height="16"
                fill={filled.has(key) ? INK : SHEET}
                stroke={a1 ? RED : RULE}
                strokeWidth={a1 ? 2 : 0.8}
              />
            );
          }),
        )}
      </g>
      <path d="M50 126 H150" stroke={INK} strokeWidth="1.3" />
    </>
  );
}

const ART: Record<CaseSlug, () => React.JSX.Element> = {
  argus: Argus,
  prism: Prism,
  sommelier: Sommelier,
  sarathi: Sarathi,
  picasso: Picasso,
  'gravity-os': GravityOs,
  kubera: Kubera,
  hestia: Hestia,
  rorschach: Rorschach,
  crescendo: Crescendo,
  metronome: Metronome,
  echo: Echo,
  herald: Herald,
  janus: Janus,
  daedalus: Daedalus,
  atlas: Atlas,
};

export function PileArt({ slug, className = '' }: { slug: CaseSlug; className?: string }) {
  const Drawing = ART[slug];
  return (
    <svg data-art={slug} aria-hidden="true" viewBox="0 0 200 130" className={className}>
      <Drawing />
    </svg>
  );
}
