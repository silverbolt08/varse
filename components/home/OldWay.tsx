import type { CSSProperties } from 'react';
import { home } from '../../lib/copy/home';
import { DecisionRecord } from './DecisionRecord';

/**
 * The old way, pinned while the paper piles onto one desk on the left. Each
 * failure prints as the scroll reaches it (CSS reads --scene-t from the stage).
 */
export function OldWay() {
  const { heading, failures, statement } = home.oldWay;

  return (
    <section id="old-way" data-scene="old-way" className="relative z-[1] md:h-[260vh]">
      <div className="flex flex-col justify-center px-5 py-24 md:sticky md:top-0 md:h-[100svh] md:py-0 md:pr-10 md:pl-[48%]">
        <h2 className="max-w-[22ch] text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.04] font-semibold tracking-[-0.025em]">
          {heading}
        </h2>

        <div className="mt-10 flex items-start justify-between gap-10 md:mt-12">
          <ul className="flex flex-col gap-4 md:gap-5">
            {failures.map((failure, i) => (
              <li
                key={failure}
                style={{ '--n': i } as CSSProperties}
                className="failure max-w-[19ch] border-l-4 border-stamp pl-5 text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.05] font-semibold tracking-[-0.02em]"
              >
                {failure}
              </li>
            ))}
          </ul>
          <DecisionRecord />
        </div>

        <p className="mt-10 max-w-[50ch] text-[1.0625rem] leading-[1.6] md:mt-12">{statement}</p>
      </div>
    </section>
  );
}
