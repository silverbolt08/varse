/**
 * The only numbers the site may print in its copy, each with where it comes
 * from. `tests/unit/copy.test.ts` fails on any digit run not found here.
 * Add a figure only with a real source; never an estimate.
 */
export const figureAllowlist: { text: string; source: string }[] = [
  {
    text: '377-item assessment catalogue',
    source: 'silverbolt08/Sommelier README: the SHL catalogue it was built against',
  },
];
