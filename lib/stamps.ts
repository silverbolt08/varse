import type { CaseSlug } from './content/cases';

/**
 * Every reason a stamp can show, with the file in the system's public
 * repository that it comes from. The paperwork on the site is illustrative;
 * these reasons are real. Nothing may print a stamp that is not in this list.
 * `npm run check:stamps` confirms each source still exists.
 */
export type StampKind = 'approved' | 'held' | 'rejected';

export type Stamp = {
  /** `${system}:${code}` */
  id: string;
  system: CaseSlug;
  kind: StampKind;
  /** What the stamp says. At most 22 characters. */
  verdict: string;
  /** The line under it. At most 48 characters. */
  reason: string;
  source: { repo: string; path: string };
};

export const STAMP_INK: Record<StampKind, string> = {
  approved: '#1D2BD8',
  rejected: '#D2281C',
  held: '#000000',
};

const ARGUS = 'silverbolt08/Argus';
const PRISM = 'silverbolt08/Prism';
const SOMMELIER = 'silverbolt08/Sommelier';
const SARATHI = 'silverbolt08/Sarathi';
const CATALOG = 'api/vte/checks/catalog.py';
const GATEKEEPER = 'app/gatekeeper.py';
const KYC_GST = 'src/domain/kyc/gst-checks.ts';
const KYC_VERDICT = 'src/domain/kyc/assess-kyc.ts';

export const stamps: Stamp[] = [
  // Argus: supplier verification. Codes from catalog.py; outcomes from the README.
  { id: 'argus:GSTIN_CANCELLED', system: 'argus', kind: 'rejected', verdict: 'Rejected', reason: 'GST registration cancelled', source: { repo: ARGUS, path: CATALOG } },
  { id: 'argus:SANCTIONS_HIT', system: 'argus', kind: 'rejected', verdict: 'Rejected', reason: 'Name on a UN or MHA watchlist', source: { repo: ARGUS, path: CATALOG } },
  { id: 'argus:SHARED_BANK_WITH_REJECTED', system: 'argus', kind: 'rejected', verdict: 'Rejected', reason: 'Bank account shared with a rejected vendor', source: { repo: ARGUS, path: CATALOG } },
  { id: 'argus:REGISTRY_GSTIN_MISMATCH', system: 'argus', kind: 'rejected', verdict: 'Rejected', reason: 'Registry gives this GSTIN to another company', source: { repo: ARGUS, path: CATALOG } },
  { id: 'argus:SANCTIONS_POSSIBLE', system: 'argus', kind: 'held', verdict: 'Held for a person', reason: 'Possible watchlist match', source: { repo: ARGUS, path: CATALOG } },
  { id: 'argus:NAME_PARTIAL_MATCH', system: 'argus', kind: 'held', verdict: 'Held for a person', reason: 'Names close, but not the same', source: { repo: ARGUS, path: CATALOG } },
  { id: 'argus:EDIT_METADATA', system: 'argus', kind: 'held', verdict: 'Held for a person', reason: 'File was opened in editing software', source: { repo: ARGUS, path: CATALOG } },
  { id: 'argus:GRAPH_LINK_REVIEW', system: 'argus', kind: 'held', verdict: 'Held for a person', reason: 'Linked to another vendor', source: { repo: ARGUS, path: CATALOG } },
  { id: 'argus:APPROVED', system: 'argus', kind: 'approved', verdict: 'Approved', reason: 'Every check passed', source: { repo: ARGUS, path: 'README.md' } },

  // Prism: factory energy bill. Answer types from the recorded traces.
  { id: 'prism:refused', system: 'prism', kind: 'rejected', verdict: 'Refused', reason: 'Asks for a figure not computed from the data', source: { repo: PRISM, path: 'docs/traces/refused.json' } },
  { id: 'prism:not_in_data', system: 'prism', kind: 'held', verdict: 'Not in the data', reason: 'It will not estimate what the data lacks', source: { repo: PRISM, path: 'docs/traces/not_in_data.json' } },
  { id: 'prism:decomposition', system: 'prism', kind: 'approved', verdict: 'Explained', reason: 'Five causes that add up to the change', source: { repo: PRISM, path: 'docs/traces/decomposition.json' } },

  // Sommelier: assessment shortlists. Rules from the gatekeeper.
  { id: 'sommelier:dropped_unresolvable', system: 'sommelier', kind: 'rejected', verdict: 'Removed', reason: 'Not in the catalogue', source: { repo: SOMMELIER, path: GATEKEEPER } },
  { id: 'sommelier:enforced_bans', system: 'sommelier', kind: 'rejected', verdict: 'Removed', reason: 'The recruiter took it off the list', source: { repo: SOMMELIER, path: GATEKEEPER } },
  { id: 'sommelier:no_match', system: 'sommelier', kind: 'held', verdict: 'Asks for more', reason: 'No confident match yet', source: { repo: SOMMELIER, path: GATEKEEPER } },
  { id: 'sommelier:resolved', system: 'sommelier', kind: 'approved', verdict: 'Shortlisted', reason: 'Every item resolved against the catalogue', source: { repo: SOMMELIER, path: GATEKEEPER } },

  // Sarathi: small-business sign-up and KYC. Verdicts from the KYC domain.
  { id: 'sarathi:GST_STATUS', system: 'sarathi', kind: 'rejected', verdict: 'Rejected', reason: 'GST registration is not active', source: { repo: SARATHI, path: KYC_GST } },
  { id: 'sarathi:RETAKE', system: 'sarathi', kind: 'held', verdict: 'Retake', reason: 'Certificate too blurred to read', source: { repo: SARATHI, path: KYC_GST } },
  { id: 'sarathi:MANUAL_REVIEW', system: 'sarathi', kind: 'held', verdict: 'Held for a person', reason: 'Name differs from the registry', source: { repo: SARATHI, path: KYC_GST } },
  { id: 'sarathi:VERIFIED', system: 'sarathi', kind: 'approved', verdict: 'Verified', reason: 'Every check on the documents passed', source: { repo: SARATHI, path: KYC_VERDICT } },
];

export function stampsFor(system: CaseSlug): Stamp[] {
  return stamps.filter((stamp) => stamp.system === system);
}
