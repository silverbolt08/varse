/**
 * Ballpoint doodles for the margins of "What changes on your desk", one per
 * change, in the order of home.changes. Decoration only: hidden from screen
 * readers, and from screens too narrow to leave a margin.
 */

const PEN = 'var(--color-ballpoint)';
const INK = 'var(--color-toner)';
const RULE = 'var(--color-carbon)';
const SHEET = '#F8F8F5';

/** A rule slip stapled to the page, with a bracket pointing back at the call. */
function RuleSlip() {
  return (
    <>
      <g transform="rotate(4 120 70)">
        <rect x="62" y="30" width="116" height="78" fill={SHEET} stroke={INK} strokeWidth="1" />
        <rect x="74" y="44" width="62" height="5" fill={INK} />
        <path d="M74 64 H164 M74 78 H156 M74 92 H140" stroke={RULE} strokeWidth="1" />
        <path d="M70 27 H92" stroke={INK} strokeWidth="2.6" />
      </g>
      <path d="M56 70 C40 72 26 74 10 66" stroke={PEN} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path
        d="M18 58 L9 66 L20 71"
        stroke={PEN}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M182 50 q6 20 0 40" stroke={PEN} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </>
  );
}

/** An in-tray holding one sheet, clipped, waiting for a person. */
function InTray() {
  return (
    <>
      <g transform="rotate(-4 100 70)">
        <rect x="44" y="34" width="112" height="70" fill={SHEET} stroke={INK} strokeWidth="1" />
        <rect x="56" y="46" width="54" height="5" fill={INK} />
        <path d="M56 62 H140 M56 74 H128" stroke={RULE} strokeWidth="1" />
      </g>
      <path
        d="M62 26 V52 Q62 59 69 59 Q76 59 76 52 V32 Q76 26 70 26 Q66 26 66 32 V48"
        stroke={RULE}
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M20 92 H180 L168 124 H32 Z"
        fill="var(--color-photocopy)"
        stroke={PEN}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M38 108 H162" stroke={PEN} strokeWidth="1" strokeLinecap="round" />
      <path d="M150 20 q10 -8 18 2 q6 8 -2 14" stroke={PEN} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </>
  );
}

/** The rules, written down, each one ticked. */
function Checklist() {
  const rows = [34, 58, 82, 106];
  const lengths = [96, 118, 84, 106];
  return (
    <g transform="rotate(-3 100 75)">
      <rect x="26" y="14" width="150" height="122" fill={SHEET} stroke={INK} strokeWidth="1" />
      {rows.map((y, i) => (
        <g key={y}>
          <rect x="40" y={y - 7} width="12" height="12" fill="none" stroke={INK} strokeWidth="1" />
          <path d={`M62 ${y} H${62 + lengths[i]}`} stroke={INK} strokeWidth="1.4" />
          <path
            d={`M38 ${y - 2} L44 ${y + 5} L56 ${y - 12}`}
            stroke={PEN}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </g>
  );
}

/** Reading glasses set down beside a pen: someone else does the reading now. */
function Glasses() {
  return (
    <>
      <g stroke={PEN} strokeWidth="1.8" fill="none" strokeLinecap="round">
        <circle cx="70" cy="62" r="24" />
        <circle cx="132" cy="62" r="24" />
        <path d="M94 58 Q101 48 108 58" />
        <path d="M46 56 L12 40" />
        <path d="M156 56 L186 44" />
      </g>
      <path d="M40 132 L158 96" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M158 96 L170 92" stroke={PEN} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

const DRAWINGS = [RuleSlip, InTray, Checklist, Glasses];

export function Doodle({ index }: { index: number }) {
  const Drawing = DRAWINGS[index % DRAWINGS.length];
  return (
    <svg
      data-doodle
      aria-hidden="true"
      viewBox="0 0 200 150"
      className="pointer-events-none absolute -top-8 -right-10 hidden w-[min(17vw,290px)] xl:block"
    >
      <Drawing />
    </svg>
  );
}
