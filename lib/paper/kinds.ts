/**
 * The paperwork in the pile. Generic and illustrative by design: no real
 * organisation, no real person, no figure that could read as a result.
 */
export const PAPER_KINDS = [
  { id: 'invoice', title: 'Invoice' },
  { id: 'utility-bill', title: 'Electricity bill' },
  { id: 'vendor-form', title: 'Vendor registration form' },
  { id: 'email', title: 'Fwd: Re: documents attached' },
  { id: 'kyc-form', title: 'Know your customer form' },
  { id: 'spreadsheet', title: 'Sheet1' },
  { id: 'job-brief', title: 'Role brief' },
] as const;

export type PaperKindId = (typeof PAPER_KINDS)[number]['id'];
