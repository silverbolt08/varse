import { home } from '../../lib/copy/home';

export function Hero() {
  const { headline, sub, cta } = home.hero;

  return (
    <section
      id="hero"
      data-scene="hero"
      className="page-frame relative z-[1] flex min-h-[100svh] flex-col justify-end pt-28 pb-10 md:pb-14"
    >
      <h1 className="font-display max-w-[9ch] text-balance md:max-w-none text-[clamp(4.6rem,12.8vw,11.5rem)] leading-[0.84] tracking-[0.005em] uppercase">
        {headline}
      </h1>

      <div className="mt-8 flex flex-col gap-7 md:mt-10 md:flex-row md:items-end md:justify-between">
        <p className="max-w-[46ch] bg-photocopy px-5 py-4 text-[1.0625rem] leading-[1.6] shadow-[0_18px_40px_-22px_rgba(0,0,0,0.6)] md:-rotate-[0.6deg] md:px-6 md:py-5 md:text-[1.15rem]">{sub}</p>
        <a
          href="#close"
          className="self-start bg-ballpoint px-7 py-4 text-[1.05rem] font-semibold text-photocopy transition-transform hover:-rotate-1 md:self-auto"
        >
          {cta}
        </a>
      </div>
    </section>
  );
}
