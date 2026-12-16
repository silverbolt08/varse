import { home } from '../../lib/copy/home';
import { Doodle } from './Doodles';

export function Changes() {
  return (
    <section id="changes" data-scene="changes" className="relative z-[1] px-5 py-28 md:px-10 md:py-40">
      <h2 className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold tracking-[-0.015em]">{home.changesHeading}</h2>

      <div className="mt-12 grid gap-x-16 gap-y-16 md:mt-20 md:grid-cols-2 md:gap-y-28">
        {home.changes.map((change, i) => (
          <article key={change.heading} className={i % 2 === 1 ? 'md:mt-40' : ''}>
            <h3 className="max-w-[16ch] text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.025em]">
              {change.heading}
            </h3>
            {/* The doodle sits in the margin beside the paragraph, where the column has room. */}
            <div className="relative mt-5">
              <p className="max-w-[42ch] text-[1.0625rem] leading-[1.6]">{change.body}</p>
              <Doodle index={i} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
