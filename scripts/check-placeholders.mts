import { assertContactReady, contact } from '../lib/contact.ts';

try {
  assertContactReady(contact);
  console.log('Contact details are real.');
} catch (error) {
  console.error((error as Error).message);
  process.exit(1);
}
