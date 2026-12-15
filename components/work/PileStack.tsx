import Link from 'next/link';
import { caseBySlug, type CaseSlug } from '../../lib/content/cases';
import { home } from '../../lib/copy/home';
import { STAMP_INK, stampsFor } from '../../lib/stamps';

/** Greeked line widths for the paperwork texture, as percentages. */
const LINES = [92, 78, 86, 64, 90, 72, 81, 58, 88, 69];

/**
 * A stack of paper for one pile. The top sheet names the problem; hovering or
 * focusing lifts it to show the sheet beneath, stamped with one of the
 * system's real rules. The system comes second, as the proof.
 */
export function PileStack({ slug, size = 'home' }: { slug: CaseSlug; size?: 'home' | 'index' }) {
  const item = home.piles.items.find((p) => p.slug === slug)!;
  const entry = caseBySlug(slug)!;
  const shown = stampsFor(slug).find((s) => s.kind !== 'approved') ?? stampsFor(slug)[0];
  const ink = STAMP_INK[shown.kind];
  const big = size === 'index';

  return (
    <li data-pile className="list-none pt-10">
      <Link href={`/work/${slug}/`} className="group block outline-none">
        <div className={`relative aspect-[0.74] ${big ? 'max-w-[430px]' : ''}`}>
          {/* The stack's edges, so it reads as a pile before anyone touches it. */}
          <div aria-hidden="true" className="absolute inset-0 translate-x-[7px] translate-y-[6px] rotate-[2.4deg] bg-[#F3F3EF] shadow-[0_10px_24px_-16px_rgba(0,0,0,0.5)]" />
          <div aria-hidden="true" className="absolute inset-0 -translate-x-[5px] translate-y-[3px] -rotate-[1.6deg] bg-[#F6F6F2] shadow-[0_10px_24px_-16px_rgba(0,0,0,0.5)]" />

          {/* The sheet underneath, already decided. */}
          <div aria-hidden="true" className="absolute inset-0 flex items-end justify-center bg-[#F8F8F5] pb-[16%] shadow-[0_10px_24px_-16px_rgba(0,0,0,0.5)]">
            <span
              className="font-display -rotate-[7deg] border-[5px] px-4 py-1.5 text-center leading-none uppercase outline-2 outline-offset-[-10px]"
              style={{ color: ink, borderColor: ink, outlineColor: ink, outlineStyle: 'solid', fontSize: big ? '2.4rem' : '1.7rem' }}
            >
              {shown.verdict}
            </span>
          </div>

          {/* The top sheet: the problem first, the system as proof. */}
          <div className="absolute inset-0 flex flex-col bg-white p-6 shadow-[0_18px_36px_-20px_rgba(0,0,0,0.6)] transition-transform duration-500 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-[34%] group-hover:-rotate-[3deg] group-focus-visible:-translate-y-[34%] group-focus-visible:-rotate-[3deg] group-focus-visible:outline-2 group-focus-visible:outline-ballpoint">
            <span className={`${big ? 'text-[2rem]' : 'text-[1.55rem]'} leading-[1.05] font-semibold tracking-[-0.02em]`}>
              {item.pile}
            </span>
            <span className="mt-3 text-[1rem] leading-[1.5]">{item.problem}</span>
            <span aria-hidden="true" className="mt-5 flex flex-col gap-[9px] opacity-60">
              {LINES.slice(0, big ? 10 : 6).map((w, i) => (
                <span key={i} className="block h-[5px] bg-toner/70" style={{ width: `${w}%` }} />
              ))}
            </span>
            <span className="mt-auto pt-5 text-[0.88rem] leading-[1.45]">
              <span className="font-semibold text-ballpoint">{capitalise(slug)}</span>
              <span className="mt-1 block">{entry.programme}</span>
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

function capitalise(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
