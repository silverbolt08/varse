import Link from 'next/link';
import { Wordmark } from '../brand/Wordmark';
import { SoundToggle } from './SoundToggle';

export function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 text-photocopy mix-blend-difference">
      <nav className="pointer-events-auto mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10 md:py-6">
        <Link href="/" aria-label="Varse, home" className="text-[1.9rem] md:text-[2.2rem]">
          <Wordmark />
        </Link>

        <ul className="flex items-center gap-5 text-[0.95rem] font-medium md:gap-8">
          <li>
            <Link href="/work/" className="underline-offset-4 hover:underline">
              Work
            </Link>
          </li>
          <li>
            <Link href="/#close" className="underline-offset-4 hover:underline">
              Contact
            </Link>
          </li>
          <li>
            <SoundToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
