import type { Metadata } from 'next';
import { PileStack } from '../../components/work/PileStack';
import { cases } from '../../lib/content/cases';
import { workIndex } from '../../lib/copy/work';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Every pile of work we have already cleared, from supplier checks and invoices to dashboards, hotels and warehouses.',
};

export default function WorkIndex() {
  const { heading, intro } = workIndex;
  const items = [...cases].sort((a, b) => a.order - b.order);

  return (
    <main className="relative z-[1] px-5 pt-32 pb-28 md:px-10 md:pt-40">
      <h1 className="max-w-[16ch] text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.96] font-semibold tracking-[-0.035em]">
        {heading}
      </h1>
      <p className="mt-8 max-w-[52ch] text-[1.0625rem] leading-[1.6]">{intro}</p>

      <ul className="mt-16 grid gap-12 sm:grid-cols-2 md:mt-24 md:gap-x-14 md:gap-y-20 xl:grid-cols-4 xl:gap-x-8">
        {items.map((item) => (
          <PileStack key={item.slug} slug={item.slug} size="index" />
        ))}
      </ul>
    </main>
  );
}
