export type CaseSlug = 'argus' | 'prism' | 'sommelier' | 'sarathi';

export type CaseStudy = {
  slug: CaseSlug;
  /** What the system does, in the buyer's words. The case study's title. */
  domain: string;
  /**
   * The programme the system was genuinely built for, or the catalogue it was
   * built against. Never a client, never an endorsement. Stated in the factual
   * "Built for / Built against / Built independently" form.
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
    domain: 'Supplier verification and onboarding',
    programme: 'Built independently, for the Indian vendor-onboarding market',
    guarantee:
      'AI reads documents and writes messages. Fixed rules make every decision, and nothing is ever rejected on uncertainty — an unclear case goes to a person with the evidence laid out.',
    liveUrl: 'https://vendor-trust-engine-production-f7e3491e.up.railway.app',
    order: 1,
  },
  {
    slug: 'prism',
    domain: 'Factory energy cost decomposition',
    programme:
      'Built for the HCLTech Future Ready AI Engineer Hackathon, IIIT Delhi, 11 October 2026',
    guarantee:
      'The model classifies the request and writes the prose. It never computes a number and never decides what is wasteful. Every figure comes from code and is checked against a registry before the response leaves.',
    order: 2,
  },
  {
    slug: 'sommelier',
    domain: 'Assessment recommendation over a fixed catalogue',
    programme: "Built against SHL's published 377-item assessment catalogue",
    guarantee:
      'Every response is re-resolved against the catalogue before it is emitted. Returning something that is not in the catalogue is not a prompt instruction the model might ignore; it is a code path that cannot produce one. Measured across every evaluation run: zero off-catalogue results.',
    order: 3,
  },
  {
    slug: 'sarathi',
    domain: 'Bilingual business onboarding and KYC',
    programme: 'Built for Airtel SYNC, YTL Hackathon 2026, Enterprise Track A',
    guarantee:
      'Code chooses the bundle; the model only reads and words it. Consent is taken before any document is read, and the operator in the case is fictional with entirely synthetic data.',
    order: 4,
  },
];

export function caseBySlug(slug: string): CaseStudy | undefined {
  return cases.find((entry) => entry.slug === slug);
}
