import { describe, expect, it } from 'vitest';
import { assertContactReady, contact } from '../../lib/contact';

describe('contact details', () => {
  it('exposes a non-empty telephone and email so no link renders blank', () => {
    expect(contact.telephone.length).toBeGreaterThan(0);
    expect(contact.email.length).toBeGreaterThan(0);
  });

  it('carries the real Indian telephone number, dialable once spaces go', () => {
    expect(contact.telephone).not.toBe('+00 0000 000000');
    expect(contact.telephone.replace(/\s/g, '')).toBe('+919310077191');
  });
});

describe('assertContactReady', () => {
  it('throws while the details are still placeholders', () => {
    expect(() =>
      assertContactReady({ telephone: '+00 0000 000000', email: 'hello@varse.tech', isPlaceholder: true }),
    ).toThrow(/placeholder/i);
  });

  it('names both fields in the error so neither is missed', () => {
    let message = '';
    try {
      assertContactReady({ telephone: 'x', email: 'y', isPlaceholder: true });
    } catch (error) {
      message = (error as Error).message;
    }
    expect(message).toContain('telephone');
    expect(message).toContain('email');
  });

  it('returns without throwing once the details are real', () => {
    expect(() =>
      assertContactReady({ telephone: '+91 98765 43210', email: 'work@varse.tech', isPlaceholder: false }),
    ).not.toThrow();
  });
});
