import type { MDXComponents } from 'mdx/types';

/** Case-study prose on the photocopy ground: toner text, 60ch measure. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    p: ({ children }) => <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-[1.65]">{children}</p>,
    h2: ({ children }) => (
      <h3 className="mt-12 max-w-[28ch] text-[1.45rem] leading-tight font-semibold tracking-[-0.015em]">
        {children}
      </h3>
    ),
    ul: ({ children }) => <ul className="mt-5 flex max-w-[60ch] list-none flex-col gap-3">{children}</ul>,
    li: ({ children }) => (
      <li className="border-l-2 border-carbon pl-4 text-[1.0625rem] leading-[1.6]">{children}</li>
    ),
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    ...components,
  };
}
