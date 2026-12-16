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

const ART: Record<CaseSlug, () => React.JSX.Element> = {
  argus: Argus,
  prism: Prism,
  sommelier: Sommelier,
  sarathi: Sarathi,
};

export function PileArt({ slug, className = '' }: { slug: CaseSlug; className?: string }) {
  const Drawing = ART[slug];
  return (
    <svg data-art={slug} aria-hidden="true" viewBox="0 0 200 130" className={className}>
      <Drawing />
    </svg>
  );
}
