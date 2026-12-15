import Link from 'next/link';
import { LostSheet } from '../components/work/LostSheet';

export default function NotFound() {
  return (
    <main className="relative z-[1] h-[100svh] overflow-hidden px-5 pt-32 md:px-10 md:pt-40">
      <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.96] font-semibold tracking-[-0.035em]">
        This page fell behind the desk.
      </h1>
      <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-[1.6]">
        The address may have changed, or it never existed. Start again from the top of the pile.
      </p>
      <p className="mt-10">
        <Link href="/" className="inline-block bg-ballpoint px-6 py-3.5 font-semibold text-photocopy">
          Back to the start
        </Link>
      </p>
      <LostSheet />
    </main>
  );
}
