import { contact } from '../../lib/contact';
import { Wordmark } from '../brand/Wordmark';

export function Footer() {
  const tel = contact.telephone.replace(/\s/g, '');

  return (
    <footer className="relative z-[1] border-t border-toner">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <Wordmark className="text-[2.6rem]" />
          <p className="mt-3 max-w-[40ch] text-[0.95rem] leading-[1.55]">
            AI systems for the work your people do by reading.
          </p>
        </div>

        <address className="flex flex-col gap-1 text-[0.95rem] not-italic md:items-end">
          <a href={`tel:${tel}`} className="underline-offset-4 hover:underline">
            {contact.telephone}
          </a>
          <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">
            {contact.email}
          </a>
          <span className="mt-3">© {new Date().getFullYear()} Varse</span>
        </address>
      </div>
    </footer>
  );
}
