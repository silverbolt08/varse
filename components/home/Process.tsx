import { process } from '../../lib/copy/process';

export function Process() {
  return (
    <section id="process" data-scene="process" className="relative z-[1] px-5 py-28 md:px-10 md:py-40">
      <h2 className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold tracking-[-0.015em]">How we work</h2>

      <ol className="mt-12 grid gap-12 md:mt-20 md:grid-cols-4 md:gap-8">
        {process.map((step, i) => (
          <li key={step.title} className="border-t-2 border-toner pt-5">
            <span aria-hidden="true" className="block text-[3.2rem] leading-none font-semibold text-carbon tabular-nums">
              {i + 1}
            </span>
            <h3 className="mt-6 text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.015em]">{step.title}</h3>
            <p className="mt-3 max-w-[34ch] text-[1rem] leading-[1.55]">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
