import type { CaseSlug } from '../content/cases';

/**
 * Everything the home page says. Sections render this as plain HTML; the
 * paper and the motion never own copy. Spec §7.4.
 */
export type HomeCopy = {
  hero: { headline: string; sub: string; cta: string };
  oldWay: {
    heading: string;
    failures: string[];
    statement: string;
    /** A blank decision record: the call was made, the reason never written. */
    record: { title: string; fields: { label: string; entry: string }[]; reason: string };
  };
  split: { heading: string; body: string };
  changesHeading: string;
  changes: { heading: string; body: string }[];
  piles: {
    heading: string;
    intro: string;
    items: { slug: CaseSlug; pile: string; problem: string }[];
  };
  close: { headline: string; body: string };
};

export const home: HomeCopy = {
  hero: {
    // Approved by the client, 2026-12-15.
    headline: 'We take the pile off your desk.',
    sub: 'Varse builds AI systems for the work your people do by reading: forms, bills, documents, requests. The model reads. Fixed rules decide. Every decision comes with its reason.',
    cta: 'Bring us your pile',
  },

  oldWay: {
    heading: 'Somewhere in your building, someone is reading this pile by hand.',
    failures: [
      'Nobody checked it against the registry.',
      'Nobody wrote down why.',
      'It got answered anyway.',
      'It’ll happen again next month.',
    ],
    statement:
      'Today this work is done by someone reading things and making calls that leave no record of why. Slowness is what you notice. The inconsistency and the missing record are what cost you.',
    record: {
      title: 'Decision record',
      fields: [
        { label: 'Case', entry: 'New supplier' },
        { label: 'Decision', entry: 'Approved' },
      ],
      reason: 'Reason for decision',
    },
  },

  split: {
    heading: 'Same pile. Different desk.',
    body: 'On one side, the way it’s done now. On the other, a system we built: the model reads each sheet, fixed rules make the call, and anything uncertain is held for a person. Every stamp you see quotes a real rule from Argus, the supplier check we built.',
  },

  changesHeading: 'What changes on your desk',
  changes: [
    {
      heading: 'Every call has a reason you can read.',
      body: 'Each outcome cites the rule that produced it. When someone asks why, the answer is already written down.',
    },
    {
      heading: 'Uncertain cases wait for a person, not a guess.',
      body: 'When the evidence is unclear, the work stops and goes to someone on your team with the evidence laid out. Nothing is rejected on a hunch.',
    },
    {
      heading: 'Your rules, written down, applied the same way every time.',
      body: 'We write the rules down with the people who use them. The system applies them the same way on Monday morning and Friday night.',
    },
    {
      heading: 'Your people do the judging, not the reading.',
      body: 'Reading, extracting and cross-checking is what a machine does well. The hard calls stay with the people you trust to make them.',
    },
  ],

  piles: {
    heading: 'Eight piles we’ve already cleared.',
    intro:
      'We sell the service, not a product. These are systems we built in hackathon programmes, to outside briefs and on our own, each for a different pile. They’re here to show what we can do with yours.',
    items: [
      {
        slug: 'argus',
        pile: 'Supplier paperwork',
        problem: 'Checking a new vendor is who they say they are, before anyone pays them.',
      },
      {
        slug: 'prism',
        pile: 'The energy bill',
        problem: 'Working out why the factory’s bill went up, and which part anyone can control.',
      },
      {
        slug: 'sommelier',
        pile: 'The role brief',
        problem: 'Turning a recruiter’s description into a shortlist of assessments that really exist.',
      },
      {
        slug: 'sarathi',
        pile: 'The sign-up documents',
        problem: 'Getting a small business from “which plan?” to activated, in Hindi or English.',
      },
      {
        slug: 'picasso',
        pile: 'The monthly numbers',
        problem: 'Turning a sheet of figures into a dashboard where the chart that matters most comes first.',
      },
      {
        slug: 'gravity-os',
        pile: 'The content calendar',
        problem: 'Writing posts for every platform from one brief, and keeping the weak drafts from going out.',
      },
      {
        slug: 'kubera',
        pile: 'The invoice queue',
        problem: 'Deciding whether a vendor’s invoice is paid, held or sent back, and saying why.',
      },
      {
        slug: 'hestia',
        pile: 'The front desk',
        problem: 'Giving every arriving guest a clean room that suits them, and answering them without overpromising.',
      },
    ],
  },

  close: {
    headline: 'Bring us your pile.',
    body: 'Tell us what your people read all day. We’ll tell you plainly whether a system can take it off their desk.',
  },
};
