import type { CaseSlug } from '../content/cases';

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
};
