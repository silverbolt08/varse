import { home } from '../../lib/copy/home';

/**
 * A decision record on the old desk: the case and the call are filled in by
 * hand, the reason is left blank. It prints with the second failure,
 * "Nobody wrote down why".
 */
export function DecisionRecord() {
  const { title, fields, reason } = home.oldWay.record;

  return (
    <aside
      data-record
      style={{ '--n': 1 } as React.CSSProperties}
      className="failure relative hidden w-[min(19vw,270px)] shrink-0 rotate-[2.5deg] bg-[#F8F8F5] p-5 shadow-[0_14px_30px_-18px_rgba(0,0,0,0.55)] xl:block"
    >
      {/* A staple, top left. */}
      <span aria-hidden="true" className="absolute -top-[3px] left-5 h-[3px] w-9 bg-toner" />
      <p className="border-b-2 border-toner pb-2 text-[1.05rem] font-semibold tracking-[-0.01em]">{title}</p>
      <dl className="mt-3 text-[0.9rem] leading-[1.4]">
        {fields.map((field) => (
          <div key={field.label} className="flex items-baseline gap-3 border-b border-carbon py-2">
            <dt className="w-[5.5rem] shrink-0">{field.label}</dt>
            <dd className="text-ballpoint italic">{field.entry}</dd>
          </div>
        ))}
        <div className="pt-2">
          <dt>{reason}</dt>
          <dd aria-label="Left blank" className="mt-1 flex flex-col">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="block h-[1.65rem] border-b border-carbon" />
            ))}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
