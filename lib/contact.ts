export type Contact = {
  telephone: string;
  email: string;
  isPlaceholder: boolean;
};

/**
 * The telephone is real (supplied 2026-12-16). The email is still the
 * placeholder, so `isPlaceholder` stays true and `npm run check:placeholders`
 * keeps failing until it is confirmed; the deploy only warns about it.
 */
export const contact: Contact = {
  telephone: '+91 93100 77191',
  email: 'hello@varse.tech',
  isPlaceholder: true,
};

export function assertContactReady(c: Contact): void {
  if (c.isPlaceholder) {
    throw new Error(
      'Contact details are still placeholders: replace the telephone and email in lib/contact.ts, then set isPlaceholder to false.',
    );
  }
}
