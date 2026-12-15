import { STAMP_INK, type Stamp } from '../../lib/stamps';

/** One real stamp, printed as an impression, with the file it comes from. */
export function StampCard({ stamp, tilt = 0 }: { stamp: Stamp; tilt?: number }) {
  const ink = STAMP_INK[stamp.kind];
  return (
    <figure data-stamp-id={stamp.id} className="bg-white p-5 shadow-[0_14px_30px_-20px_rgba(0,0,0,0.5)]">
      <div
        className="flex flex-col items-center border-[5px] px-4 py-4 text-center outline-2 outline-offset-[-11px]"
        style={{ borderColor: ink, outlineColor: ink, outlineStyle: 'solid', color: ink, transform: `rotate(${tilt}deg)` }}
      >
        <span className="font-display text-[2.1rem] leading-none uppercase">{stamp.verdict}</span>
        <span className="mt-2 text-[0.95rem] leading-snug font-semibold">{stamp.reason}</span>
      </div>
      <figcaption className="mt-4 text-[0.85rem] leading-snug">{stamp.source.path}</figcaption>
    </figure>
  );
}
