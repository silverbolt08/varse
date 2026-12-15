import { home } from '../../lib/copy/home';
import { PileStack } from '../work/PileStack';

export function Piles() {
  const { heading, intro, items } = home.piles;

  return (
    <section id="piles" data-scene="piles" className="relative z-[1] px-5 py-28 md:px-10 md:py-40">
      <h2 className="max-w-[16ch] text-[clamp(2.2rem,5.4vw,4.8rem)] leading-[0.98] font-semibold tracking-[-0.03em]">
        {heading}
      </h2>
      <p className="mt-8 max-w-[52ch] text-[1.0625rem] leading-[1.6]">{intro}</p>

      <ul className="mt-16 grid gap-10 sm:grid-cols-2 md:mt-24 lg:grid-cols-4 lg:gap-8">
        {items.map((item) => (
          <PileStack key={item.slug} slug={item.slug} />
        ))}
      </ul>
    </section>
  );
}
