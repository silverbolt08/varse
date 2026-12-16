import { home } from '../../lib/copy/home';
import { StampReadout } from './StampReadout';

/**
 * The split, pinned. The paper does the work: the old pile spills on the left
 * while the Varse stream stamps one sheet at a time on the right.
 */
export function Split() {
  const { heading, body } = home.split;

  return (
    <section id="split" data-scene="split" className="relative z-[1] md:h-[300vh]">
      <div className="md:sticky md:top-0 md:h-[100svh]">
        <div className="page-frame relative flex flex-col justify-end py-24 md:h-full md:py-12">
          <div className="max-w-[34rem] bg-photocopy px-6 py-6 shadow-[0_24px_50px_-26px_rgba(0,0,0,0.65)] md:px-8 md:py-8">
            <h2 className="text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-semibold tracking-[-0.03em]">{heading}</h2>
            <p className="mt-5 max-w-[44ch] text-[1.0625rem] leading-[1.6]">{body}</p>
          </div>
          <StampReadout />
        </div>
      </div>
    </section>
  );
}
