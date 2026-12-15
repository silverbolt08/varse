import { contact } from '../../lib/contact';
import { home } from '../../lib/copy/home';
import { CopyEmail } from './CopyEmail';

export function Close() {
  const { headline, body } = home.close;
  const tel = contact.telephone.replace(/\s/g, '');

  return (
    <section
      id="close"
      data-scene="close"
      className="relative z-[1] flex min-h-[100svh] flex-col items-center justify-center px-5 py-28 text-center md:px-10"
    >
      <div className="w-full max-w-[640px] bg-white px-6 py-12 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] md:px-14 md:py-16">
        <h2 className="font-display text-[clamp(3.6rem,10vw,7.5rem)] leading-[0.86] uppercase">{headline}</h2>
        <p className="mx-auto mt-7 max-w-[38ch] text-[1.0625rem] leading-[1.6]">{body}</p>

        <address className="mt-10 flex flex-col items-center gap-1 text-[1.25rem] font-medium not-italic">
          <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">
            {contact.email}
          </a>
          <a href={`tel:${tel}`} className="underline-offset-4 hover:underline">
            {contact.telephone}
          </a>
        </address>

        <div className="mt-9">
          <CopyEmail email={contact.email} />
        </div>
      </div>
    </section>
  );
}
