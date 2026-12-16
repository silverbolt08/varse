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
const PICASSO = 'silverbolt08/Picasso';
const PLACEMENT = 'src/composer/placementEngine.ts';
const GRAVITY = 'silverbolt08/GravityOS';
const CRITIC = 'marketing-agent/agents/critic.py';
const KUBERA = 'prakhar23381/invoice-desk';
const PO_MATCH = 'src/pipeline/stages/po-match.ts';
const HESTIA = 'prakhar23381/hotel-autopilot';
const ASSIGNMENT = 'hotel/planners/assignment.py';
const RORSCHACH = 'silverbolt08/Rorschach';
const VERIFIER = 'src/factory/verifier.ts';
const CRESCENDO = 'silverbolt08/Crescendo';
const AUCTION = 'backend/src/domain/auctionEngine.ts';
const METRONOME = 'prakhar23381/conveyor-monitor';
const COUNTER = 'src/conveyor/counter.py';
const ECHO = 'prakhar23381/classical-object-finder';
const FINDER = 'find_objects.py';
const HERALD = 'prakhar23381/automated-posting';
const VALIDATORS = 'app/utils/validators.py';
const JANUS = 'prakhar23381/oauth-ready';
const PIPELINE = 'src/lib/agent/pipeline.ts';
const DAEDALUS = 'prakhar23381/quest-traffic-sim';
const ATLAS = 'prakhar23381/wms-api';
const WAREHOUSE = 'warehouse/services.py';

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

  // Picasso: dashboard layout. Tiers and pairing from the placement solver.
  { id: 'picasso:hero', system: 'picasso', kind: 'approved', verdict: 'Leads the page', reason: 'The heaviest chart takes the hero place', source: { repo: PICASSO, path: PLACEMENT } },
  { id: 'picasso:hero_cap', system: 'picasso', kind: 'held', verdict: 'Stepped down', reason: 'The theme allows fewer hero charts', source: { repo: PICASSO, path: PLACEMENT } },
  { id: 'picasso:pairing', system: 'picasso', kind: 'rejected', verdict: 'Moved', reason: 'Two charts of one shape are split apart', source: { repo: PICASSO, path: PLACEMENT } },

  // Gravity OS: marketing drafts. The pass mark and the recount from the critic.
  { id: 'gravity-os:pass', system: 'gravity-os', kind: 'approved', verdict: 'Passed', reason: 'Scored at or above the pass mark', source: { repo: GRAVITY, path: CRITIC } },
  { id: 'gravity-os:recount', system: 'gravity-os', kind: 'rejected', verdict: 'Rescored', reason: 'The model’s total did not match its marks', source: { repo: GRAVITY, path: CRITIC } },
  { id: 'gravity-os:human_review', system: 'gravity-os', kind: 'held', verdict: 'Held for a person', reason: 'Still below the mark after every rewrite', source: { repo: GRAVITY, path: 'marketing-agent/main.py' } },

  // Kubera: vendor invoices. Rule codes and their actions from the match stages.
  { id: 'kubera:DUP_EXACT', system: 'kubera', kind: 'rejected', verdict: 'Rejected', reason: 'Same invoice already received', source: { repo: KUBERA, path: PO_MATCH } },
  { id: 'kubera:PO_CLOSED', system: 'kubera', kind: 'rejected', verdict: 'Rejected', reason: 'The purchase order is closed', source: { repo: KUBERA, path: PO_MATCH } },
  { id: 'kubera:VENDOR_BANK_CHANGED', system: 'kubera', kind: 'held', verdict: 'Held for review', reason: 'Bank details differ from the vendor file', source: { repo: KUBERA, path: 'src/pipeline/stages/vendor-match.ts' } },
  { id: 'kubera:approve', system: 'kubera', kind: 'approved', verdict: 'Approved', reason: 'Every check passed', source: { repo: KUBERA, path: 'src/pipeline/stages/decide.ts' } },

  // Hestia: a hotel's day. Hard checks from the room and cleaning planners.
  { id: 'hestia:step_free', system: 'hestia', kind: 'rejected', verdict: 'Not this room', reason: 'A step-free guest needs floor one', source: { repo: HESTIA, path: ASSIGNMENT } },
  { id: 'hestia:occupied', system: 'hestia', kind: 'rejected', verdict: 'Not cleaned yet', reason: 'A guest is staying in the room', source: { repo: HESTIA, path: 'hotel/planners/housekeeping.py' } },
  { id: 'hestia:refund', system: 'hestia', kind: 'held', verdict: 'Sent to the manager', reason: 'The reply promised money back', source: { repo: HESTIA, path: 'hotel/llm/fallbacks.py' } },
  { id: 'hestia:assigned', system: 'hestia', kind: 'approved', verdict: 'Room given', reason: 'Free, clean and suits the booking', source: { repo: HESTIA, path: ASSIGNMENT } },

  // Rorschach: vision-model answers, marked by the verifier.
  { id: 'rorschach:correct', system: 'rorschach', kind: 'approved', verdict: 'Correct', reason: 'Matches the answer computed from the rows', source: { repo: RORSCHACH, path: VERIFIER } },
  { id: 'rorschach:incorrect', system: 'rorschach', kind: 'rejected', verdict: 'Incorrect', reason: 'Differs from the answer the rows give', source: { repo: RORSCHACH, path: VERIFIER } },
  { id: 'rorschach:malformed', system: 'rorschach', kind: 'held', verdict: 'Malformed', reason: 'The reply could not be read as an answer', source: { repo: RORSCHACH, path: VERIFIER } },

  // Crescendo: auction rules, all in one pure module.
  { id: 'crescendo:lower_only', system: 'crescendo', kind: 'rejected', verdict: 'Bid refused', reason: 'A supplier may only lower their own price', source: { repo: CRESCENDO, path: AUCTION } },
  { id: 'crescendo:forced_close', system: 'crescendo', kind: 'held', verdict: 'Not extended', reason: 'The forced close is never crossed', source: { repo: CRESCENDO, path: AUCTION } },
  { id: 'crescendo:accepted', system: 'crescendo', kind: 'approved', verdict: 'Bid accepted', reason: 'Lower than this supplier’s last price', source: { repo: CRESCENDO, path: AUCTION } },

  // Metronome: conveyor counting. Event kinds from the line counter.
  { id: 'metronome:count', system: 'metronome', kind: 'approved', verdict: 'Counted', reason: 'Crossed the line, counted once', source: { repo: METRONOME, path: COUNTER } },
  { id: 'metronome:duplicate', system: 'metronome', kind: 'rejected', verdict: 'Not counted', reason: 'Part of an object already counted', source: { repo: METRONOME, path: COUNTER } },
  { id: 'metronome:reverse', system: 'metronome', kind: 'held', verdict: 'Reversal', reason: 'Crossed back upstream, logged apart', source: { repo: METRONOME, path: COUNTER } },

  // Echo: product matches. The four conditions a region must meet.
  { id: 'echo:match', system: 'echo', kind: 'approved', verdict: 'Match', reason: 'Colour, size and shape fit the example', source: { repo: ECHO, path: FINDER } },
  { id: 'echo:shape', system: 'echo', kind: 'rejected', verdict: 'Rejected', reason: 'Right colour, wrong shape', source: { repo: ECHO, path: FINDER } },
  { id: 'echo:size', system: 'echo', kind: 'rejected', verdict: 'Rejected', reason: 'Too large or too small for the product', source: { repo: ECHO, path: FINDER } },

  // Herald: the message check before anything is posted.
  { id: 'herald:link_count', system: 'herald', kind: 'rejected', verdict: 'Not posted', reason: 'The message needs exactly one link', source: { repo: HERALD, path: VALIDATORS } },
  { id: 'herald:host_not_public', system: 'herald', kind: 'rejected', verdict: 'Not posted', reason: 'The link points at a private address', source: { repo: HERALD, path: VALIDATORS } },
  { id: 'herald:extra_forbidden', system: 'herald', kind: 'held', verdict: 'Refused', reason: 'The platforms are not the caller’s choice', source: { repo: HERALD, path: 'app/schemas.py' } },
  { id: 'herald:posted', system: 'herald', kind: 'approved', verdict: 'Posted', reason: 'Sent to every configured platform', source: { repo: HERALD, path: 'app/services/posting_service.py' } },

  // Janus: OAuth guides. Evidence checks from the research pipeline.
  { id: 'janus:verified', system: 'janus', kind: 'approved', verdict: 'Verified', reason: 'The quote is on the page it cites', source: { repo: JANUS, path: PIPELINE } },
  { id: 'janus:unverified', system: 'janus', kind: 'rejected', verdict: 'Unverified', reason: 'The quote is not on its source page', source: { repo: JANUS, path: PIPELINE } },
  { id: 'janus:unknown', system: 'janus', kind: 'held', verdict: 'Unknown', reason: 'No evidence found, so none is claimed', source: { repo: JANUS, path: PIPELINE } },

  // Daedalus: traffic engine rules.
  { id: 'daedalus:insertion', system: 'daedalus', kind: 'held', verdict: 'Waiting', reason: 'A car enters only once the gap is safe', source: { repo: DAEDALUS, path: 'engine/src/insertion.ts' } },
  { id: 'daedalus:closed', system: 'daedalus', kind: 'rejected', verdict: 'Road closed', reason: 'Closed roads are never routed through', source: { repo: DAEDALUS, path: 'engine/src/routing.ts' } },
  { id: 'daedalus:amber', system: 'daedalus', kind: 'approved', verdict: 'Goes through', reason: 'Too close to stop when the light changed', source: { repo: DAEDALUS, path: 'engine/src/networkSim.ts' } },

  // Atlas: warehouse moves. Every rule from the one services module.
  { id: 'atlas:transfer_point', system: 'atlas', kind: 'rejected', verdict: 'Refused', reason: 'The transfer point stores nothing', source: { repo: ATLAS, path: WAREHOUSE } },
  { id: 'atlas:location_occupied', system: 'atlas', kind: 'rejected', verdict: 'Refused', reason: 'That location already holds a pallet', source: { repo: ATLAS, path: WAREHOUSE } },
  { id: 'atlas:location_empty', system: 'atlas', kind: 'held', verdict: 'Nothing to unload', reason: 'That location is already empty', source: { repo: ATLAS, path: WAREHOUSE } },
  { id: 'atlas:stored', system: 'atlas', kind: 'approved', verdict: 'Stored', reason: 'Moved from the transfer point to a free slot', source: { repo: ATLAS, path: WAREHOUSE } },
];

export function stampsFor(system: CaseSlug): Stamp[] {
  return stamps.filter((stamp) => stamp.system === system);
}
