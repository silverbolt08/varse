export type Contact = {
  telephone: string;
  email: string;
  isPlaceholder: boolean;
};

/**
 * Placeholder until Varse supplies real details. `npm run check:placeholders`
 * fails while `isPlaceholder` is true, and the deploy workflow runs it before
 * publishing, so these cannot reach varse.tech unnoticed.
 */
export const contact: Contact = {
  telephone: '+00 0000 000000',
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
