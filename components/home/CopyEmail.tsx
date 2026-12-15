'use client';

import { useState } from 'react';

/** Copies the address and says so. The label is the state: Copy email, then Copied. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="bg-ballpoint px-7 py-4 text-[1.05rem] font-semibold text-photocopy transition-transform hover:-rotate-1"
    >
      {copied ? 'Copied' : 'Copy email'}
    </button>
  );
}
