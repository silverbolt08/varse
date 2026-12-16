import type { CaseSlug } from '../content/cases';
import { home } from './home';

/**
 * What each work page adds to its case study: how the pile is handled without
 * the system, and what building it proves about Varse. Spec §7.5.
 */
export const workCopy: Record<CaseSlug, { oldWay: string; proves: string }> = {
  argus: {
    oldWay:
      'Someone in accounts opens four documents, reads a GST certificate by eye, checks a name against a list if they remember to, and approves. Nobody checks whether the bank account belongs to a supplier you already turned away, and nobody writes down why it passed.',
    proves:
      'We can put a hard decision behind fixed rules a reviewer can read, keep the model to reading and writing, and send anything uncertain to a person instead of guessing. Most approval work has that shape.',
  },
  prism: {
    oldWay:
      'The bill goes up, someone builds a spreadsheet, and the explanation depends on who built it. The weather gets the blame, or production does, and nobody can show which rows produced which part of the rise.',
    proves:
      'We can build a system that computes every figure in code and checks it before anyone sees it, and that refuses a question its data can’t answer. A finance team can act on it and an auditor can follow it.',
  },
  sommelier: {
    oldWay:
      'A recruiter reads a role description, searches a large catalogue by memory and keyword, and sends a shortlist. Tools that try to help can invent a plausible product that doesn’t exist, and nobody notices until someone clicks.',
    proves:
      'We can guarantee a recommender only returns things that really exist, because the code path that would return anything else isn’t there. Parts, policies, courses: any fixed inventory works the same way.',
  },
  sarathi: {
    oldWay:
      'A small business owner is asked for documents they don’t recognise, in a language they may not prefer, and the sign-up stalls where many give up. Somebody checks the documents by eye later, if at all.',
    proves:
      'We can take a person from a question to a finished sign-up in their own language, ask for consent before reading anything, and give a specific verdict on each document rather than a score.',
  },
  picasso: {
    oldWay:
      'Someone drags charts around a dashboard until it looks right to them. The figure the business cares about ends up wherever there was room, and the next person rearranges it again.',
    proves:
      'We can let a model judge what matters and still keep the result predictable, because code turns that judgement into a layout by rules anyone can read.',
  },
  'gravity-os': {
    oldWay:
      'Posts are written in a hurry for each platform, judged by whoever is around, and published whether they are good or not. Nobody can say why one draft was chosen over another.',
    proves:
      'We can hold a model’s writing to a standard it cannot quietly lower: the score is recomputed by code, weak drafts are rewritten, and the ones that still fail go to a person.',
  },
  kubera: {
    oldWay:
      'An accounts clerk opens each invoice, compares it with the purchase order and the goods received by eye, and approves most of them. A duplicate or a changed bank account slips through on a busy day.',
    proves:
      'We can put money decisions behind rules that run in a fixed order, keep the model to reading the document, and send a person only the invoices that need one.',
  },
  hestia: {
    oldWay:
      'A front desk juggles arrivals, cleaners, repairs and messages from memory. Rooms go to whoever asks first, and a tired reply promises a refund nobody approved.',
    proves:
      'We can run a whole operation’s day on fixed rules, use the model only to read and write, and stop it promising anything the business has not agreed to.',
  },
  rorschach: {
    oldWay:
      'A team tries a vision model on a few screenshots, likes the answers, and ships it. Nobody checks the answers against the data the chart was drawn from.',
    proves:
      'We can test a model the way an auditor would: against the real rows, with matched controls, so a right-sounding answer that is wrong gets caught.',
  },
  crescendo: {
    oldWay:
      'Quotes arrive by email and phone, the deadline is stretched for one supplier and not another, and nobody can show afterwards that the round was fair.',
    proves:
      'We can turn a business process with strict rules into code that enforces them every time, even under a rush of simultaneous requests.',
  },
  metronome: {
    oldWay:
      'Someone counts by hand or trusts a sensor that double-counts touching boxes and misses a stopped belt. The tally is off and nobody knows by how much.',
    proves:
      'We can make cheap cameras answer an operational question reliably, and say plainly what the numbers do and do not cover.',
  },
  echo: {
    oldWay:
      'A new product arrives and the shelf is counted by eye, because training a detector would take labelled photos nobody has.',
    proves:
      'We can solve a problem without reaching for the biggest model, and explain every decision the system makes about what it found.',
  },
  herald: {
    oldWay:
      'Someone copies the same announcement into each platform by hand, and a broken link or a failed post goes unnoticed until a customer mentions it.',
    proves:
      'We can check the input before anything goes out and report honestly on every outcome, including the ones that failed.',
  },
  janus: {
    oldWay:
      'A developer searches forums for how long a provider’s review takes, finds old and conflicting answers, and plans around a guess.',
    proves:
      'We can build a research agent whose claims carry their evidence, and check its quotes in code so it cannot invent a source.',
  },
  daedalus: {
    oldWay:
      'A junction change is decided on judgement, built, and only then does anyone see what it does to the queue.',
    proves:
      'We can give a public body a way to test a decision before making it, and say clearly which parts are measured and which are assumed.',
  },
  atlas: {
    oldWay:
      'The register is a spreadsheet updated after the fact. Two pallets are booked into one slot, and nobody can say where something was last week.',
    proves:
      'We can put a physical operation’s rules in one place, keep them true under concurrent use, and keep the history needed to answer questions later.',
  },
};

/** Piles shown on the work index only, after the eight on the home page. */
export const morePiles: { slug: CaseSlug; pile: string; problem: string }[] = [
  {
    slug: 'rorschach',
    pile: 'The chart nobody checked',
    problem: 'Finding out whether a vision model really reads a dashboard, or only sounds as if it does.',
  },
  {
    slug: 'crescendo',
    pile: 'The quotation round',
    problem: 'Running a supplier price auction whose rules hold even when bids arrive at the last second.',
  },
  {
    slug: 'metronome',
    pile: 'The tally sheet',
    problem: 'Counting what passes on a conveyor, and noticing when the belt slows or stops.',
  },
  {
    slug: 'echo',
    pile: 'The stock count',
    problem: 'Finding every unit of a new product on a shelf photo, with no training data at all.',
  },
  {
    slug: 'herald',
    pile: 'The announcement',
    problem: 'Posting one message to every platform at once, and knowing which posts really went up.',
  },
  {
    slug: 'janus',
    pile: 'The approval forms',
    problem: 'Working out how long an app’s OAuth review will take, with evidence behind every claim.',
  },
  {
    slug: 'daedalus',
    pile: 'The junction plan',
    problem: 'Seeing what closing a flyover or changing a signal does to traffic, before doing it.',
  },
  {
    slug: 'atlas',
    pile: 'The stock register',
    problem: 'Knowing which pallet sits where, and never putting two in one place.',
  },
];

/** The pile copy for any system, home or work index. */
export function pileFor(slug: CaseSlug): { slug: CaseSlug; pile: string; problem: string } {
  return [...home.piles.items, ...morePiles].find((item) => item.slug === slug)!;
}

/** The work index's own heading; it lists every pile, not only the home page's. */
export const workIndex = {
  heading: 'Every pile we’ve cleared so far.',
  intro:
    'The eight on the home page, then the rest. Some came from hackathon programmes, some from outside briefs, some we built on our own. Each shows a way the model reads while fixed rules decide.',
};
