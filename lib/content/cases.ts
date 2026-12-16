export type CaseSlug =
  | 'argus'
  | 'prism'
  | 'sommelier'
  | 'sarathi'
  | 'picasso'
  | 'gravity-os'
  | 'kubera'
  | 'hestia'
  | 'rorschach'
  | 'crescendo'
  | 'metronome'
  | 'echo'
  | 'herald'
  | 'janus'
  | 'daedalus'
  | 'atlas';

export type CaseStudy = {
  slug: CaseSlug;
  /** The name the site gives the system. Some differ from the repository's. */
  name: string;
  /** The public repository it was built in, `owner/name`. Stamps cite files here. */
  repo: string;
  /** Whether its pile sits on the home page; the rest appear on the work index only. */
  home: boolean;
  /** What the system does, in the buyer's words. The case study's title. */
  domain: string;
  /**
   * The programme the system was genuinely built for, or the catalogue it was
   * built against. Never a client, never an endorsement. Stated in the factual
   * "Built for / Built against / Built independently" form, or "Built to an
   * outside brief" where the repository shows a set brief but not who set it.
   */
  programme: string;
  /** The enforced guarantee — the sellable part. */
  guarantee: string;
  liveUrl?: string;
  order: number;
};

export const cases: CaseStudy[] = [
  {
    slug: 'argus',
    name: 'Argus',
    repo: 'silverbolt08/Argus',
    home: true,
    domain: 'Supplier verification and onboarding',
    programme: 'Built independently, for the Indian vendor-onboarding market',
    guarantee:
      'AI reads documents and writes messages. Fixed rules make every decision, and nothing is ever rejected on uncertainty — an unclear case goes to a person with the evidence laid out.',
    liveUrl: 'https://vendor-trust-engine-production-f7e3491e.up.railway.app',
    order: 1,
  },
  {
    slug: 'prism',
    name: 'Prism',
    repo: 'silverbolt08/Prism',
    home: true,
    domain: 'Factory energy cost decomposition',
    programme:
      'Built for the HCLTech Future Ready AI Engineer Hackathon, IIIT Delhi, 11 October 2026',
    guarantee:
      'The model classifies the request and writes the prose. It never computes a number and never decides what is wasteful. Every figure comes from code and is checked against a registry before the response leaves.',
    order: 2,
  },
  {
    slug: 'sommelier',
    name: 'Sommelier',
    repo: 'silverbolt08/Sommelier',
    home: true,
    domain: 'Assessment recommendation over a fixed catalogue',
    programme: "Built against SHL's published 377-item assessment catalogue",
    guarantee:
      'Every response is re-resolved against the catalogue before it is emitted. Returning something that is not in the catalogue is not a prompt instruction the model might ignore; it is a code path that cannot produce one. Measured across every evaluation run: zero off-catalogue results.',
    order: 3,
  },
  {
    slug: 'sarathi',
    name: 'Sarathi',
    repo: 'silverbolt08/Sarathi',
    home: true,
    domain: 'Bilingual business onboarding and KYC',
    programme: 'Built for Airtel SYNC, YTL Hackathon 2026, Enterprise Track A',
    guarantee:
      'Code chooses the bundle; the model only reads and words it. Consent is taken before any document is read, and the operator in the case is fictional with entirely synthetic data.',
    order: 4,
  },
  {
    slug: 'picasso',
    name: 'Picasso',
    repo: 'silverbolt08/Picasso',
    home: true,
    domain: 'Dashboards composed from the numbers',
    programme: 'Built independently',
    guarantee:
      'The model judges how much each chart matters. Code turns that into a layout by fixed rules: the heaviest chart leads, every row fills exactly, and no two charts of the same shape sit side by side.',
    order: 5,
  },
  {
    slug: 'gravity-os',
    name: 'Gravity OS',
    repo: 'silverbolt08/GravityOS',
    home: true,
    domain: 'Marketing content held to a scored standard',
    programme: 'Built independently',
    guarantee:
      'A critic scores every draft on fixed marks, and code recomputes the total from those marks instead of trusting the model’s sum. A draft below the bar is rewritten; one that still misses is flagged for a person.',
    order: 6,
  },
  {
    slug: 'kubera',
    name: 'Kubera',
    repo: 'prakhar23381/invoice-desk',
    home: true,
    domain: 'Vendor invoice approval',
    programme: 'Built independently',
    guarantee:
      'The model reads the invoice. Fixed rules decide, in a fixed order with no AI: anything that rejects wins, then anything that holds, and only a clean invoice is approved. People see only the exceptions.',
    order: 7,
  },
  {
    slug: 'hestia',
    name: 'Hestia',
    repo: 'prakhar23381/hotel-autopilot',
    home: true,
    domain: 'Running a hotel’s day',
    programme: 'Built to an outside brief',
    guarantee:
      'Rooms, cleaning and repairs are given out by fixed rules. The model only reads guest comments and drafts replies, and code checks every reply: one that promises money back is replaced and sent to the manager.',
    order: 8,
  },
  {
    slug: 'rorschach',
    name: 'Rorschach',
    repo: 'silverbolt08/Rorschach',
    home: false,
    domain: 'Checking what a vision model really reads',
    programme: 'Built independently',
    guarantee:
      'Every question has an answer computed from the rows behind the chart, so a model’s reply is marked right or wrong by code, with the rows as evidence, never by another model’s opinion.',
    order: 9,
  },
  {
    slug: 'crescendo',
    name: 'Crescendo',
    repo: 'silverbolt08/Crescendo',
    home: false,
    domain: 'Reverse auctions for requests for quotation',
    programme: 'Built to an outside brief',
    guarantee:
      'Every auction rule lives in one pure module with exhaustive tests: suppliers may only lower their own price, late changes extend the close, and the forced close is never crossed.',
    order: 10,
  },
  {
    slug: 'metronome',
    name: 'Metronome',
    repo: 'prakhar23381/conveyor-monitor',
    home: false,
    domain: 'Counting a conveyor from one camera',
    programme: 'Built independently',
    guarantee:
      'Each physical object is counted once at a line. One that crosses back is logged as a reversal, not counted again, and a stopped belt reads as stopped rather than a guessed speed.',
    order: 11,
  },
  {
    slug: 'echo',
    name: 'Echo',
    repo: 'prakhar23381/classical-object-finder',
    home: false,
    domain: 'Finding every copy of a new product',
    programme: 'Built independently',
    guarantee:
      'No training and no detector: one example box per product. A region counts only if its colour, size and shape all fit the example, and the program can say why it kept or rejected each one.',
    order: 12,
  },
  {
    slug: 'herald',
    name: 'Herald',
    repo: 'prakhar23381/automated-posting',
    home: false,
    domain: 'One announcement, posted everywhere at once',
    programme: 'Built to an outside brief',
    guarantee:
      'A message is checked before anything is posted: exactly one link, to a real public address. Each platform then reports back on its own, so one failure never hides another’s success.',
    order: 13,
  },
  {
    slug: 'janus',
    name: 'Janus',
    repo: 'prakhar23381/oauth-ready',
    home: false,
    domain: 'Getting an app through OAuth review',
    programme: 'Built independently',
    guarantee:
      'A research agent writes each guide, and every claim carries its evidence. Quotes are checked against their source pages in code, not by the model; a quote that is not on its page is marked unverified.',
    order: 14,
  },
  {
    slug: 'daedalus',
    name: 'Daedalus',
    repo: 'prakhar23381/quest-traffic-sim',
    home: false,
    domain: 'Testing a junction before anyone pours concrete',
    programme: 'Built independently',
    guarantee:
      'A city can close a flyover or retime a signal and see the effect before doing it. The engine is checked against traffic-flow theory, and the demand on its real junction is labelled synthetic.',
    order: 15,
  },
  {
    slug: 'atlas',
    name: 'Atlas',
    repo: 'prakhar23381/wms-api',
    home: false,
    domain: 'Warehouse stock, location by location',
    programme: 'Built to an outside brief',
    guarantee:
      'Every load and unload goes through one set of rules that run safely under concurrent requests: a location holds one pallet, the transfer point stores nothing, and every move is in the history.',
    order: 16,
  },
];

export function caseBySlug(slug: string): CaseStudy | undefined {
  return cases.find((entry) => entry.slug === slug);
}
