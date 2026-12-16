import type { MDXProps } from 'mdx/types';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Argus from '../../../content/cases/argus.mdx';
import Prism from '../../../content/cases/prism.mdx';
import Sommelier from '../../../content/cases/sommelier.mdx';
import Sarathi from '../../../content/cases/sarathi.mdx';
import Picasso from '../../../content/cases/picasso.mdx';
import GravityOs from '../../../content/cases/gravity-os.mdx';
import Kubera from '../../../content/cases/kubera.mdx';
import Hestia from '../../../content/cases/hestia.mdx';
import Rorschach from '../../../content/cases/rorschach.mdx';
import Crescendo from '../../../content/cases/crescendo.mdx';
import Metronome from '../../../content/cases/metronome.mdx';
import Echo from '../../../content/cases/echo.mdx';
import Herald from '../../../content/cases/herald.mdx';
import Janus from '../../../content/cases/janus.mdx';
import Daedalus from '../../../content/cases/daedalus.mdx';
import Atlas from '../../../content/cases/atlas.mdx';
import { StampCard } from '../../../components/work/StampCard';
import { caseBySlug, cases, type CaseSlug } from '../../../lib/content/cases';
import { pileFor, workCopy } from '../../../lib/copy/work';
import { stampsFor } from '../../../lib/stamps';

const BODIES: Record<CaseSlug, (props: MDXProps) => React.JSX.Element> = {
  argus: Argus,
  prism: Prism,
  sommelier: Sommelier,
  sarathi: Sarathi,
  picasso: Picasso,
  'gravity-os': GravityOs,
  kubera: Kubera,
  hestia: Hestia,
  rorschach: Rorschach,
  crescendo: Crescendo,
  metronome: Metronome,
  echo: Echo,
  herald: Herald,
  janus: Janus,
  daedalus: Daedalus,
  atlas: Atlas,
};

const TILTS = [-2.5, 1.5, -1, 2, -1.8, 1];

export function generateStaticParams() {
  return cases.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = caseBySlug(slug);
  if (!entry) return {};
  return { title: entry.domain, description: entry.guarantee };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = caseBySlug(slug);
  if (!entry) notFound();
  const Body = BODIES[entry.slug];
  const pile = pileFor(entry.slug);
  const copy = workCopy[entry.slug];

  return (
    <main className="relative z-[1] px-5 pt-32 pb-28 md:px-10 md:pt-40">
      <article className="mx-auto max-w-[1100px]">
        <p className="text-[1.05rem] font-semibold text-ballpoint">{pile.pile}</p>
        <h1 className="mt-3 max-w-[18ch] text-[clamp(2.4rem,5.8vw,5rem)] leading-[0.98] font-semibold tracking-[-0.035em]">
          {entry.domain}
        </h1>
        <p data-attribution className="mt-6 max-w-[60ch] text-[1rem] leading-[1.55]">
          {entry.programme}
        </p>
        {entry.liveUrl && (
          <p className="mt-5">
            <a href={entry.liveUrl} className="font-semibold text-ballpoint underline underline-offset-4">
              Open the live deployment
            </a>
          </p>
        )}

        <section className="mt-20 grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="text-[1.6rem] leading-tight font-semibold tracking-[-0.015em]">How it’s done without it</h2>
          <p className="max-w-[56ch] border-l-4 border-stamp pl-5 text-[1.2rem] leading-[1.55]">{copy.oldWay}</p>
        </section>

        <section className="mt-20 grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="text-[1.6rem] leading-tight font-semibold tracking-[-0.015em]">What we built</h2>
          <div className="[&>p:first-child]:mt-0">
            <Body />
          </div>
        </section>

        <section className="mt-24">
          <h2 className="text-[1.6rem] leading-tight font-semibold tracking-[-0.015em]">The stamps it prints</h2>
          <p className="mt-3 max-w-[56ch] text-[1rem] leading-[1.55]">
            Each one is a real rule from the system’s public code, with the file it lives in.
          </p>
          <div data-stamps className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stampsFor(entry.slug).map((stamp, i) => (
              <StampCard key={stamp.id} stamp={stamp} tilt={TILTS[i % TILTS.length]} />
            ))}
          </div>
        </section>

        <section className="mt-24 bg-white px-6 py-10 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.55)] md:px-12 md:py-14">
          <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight font-semibold tracking-[-0.025em]">
            What this proves about us
          </h2>
          <p className="mt-5 max-w-[56ch] text-[1.2rem] leading-[1.55]">{copy.proves}</p>
          <p className="mt-8">
            <Link href="/#close" className="inline-block bg-ballpoint px-6 py-3.5 font-semibold text-photocopy">
              Bring us your pile
            </Link>
          </p>
        </section>

        <p className="mt-16">
          <Link href="/work/" className="font-semibold underline underline-offset-4">
            Every pile we’ve cleared
          </Link>
        </p>
      </article>
    </main>
  );
}
