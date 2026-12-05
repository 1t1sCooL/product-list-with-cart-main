import { describe, expect, it } from 'vitest';
import { nextFocusIndex } from './focus-after-remove';

describe('nextFocusIndex', () => {
  it('focuses the line that moved into the removed slot', () => {
    expect(nextFocusIndex(0, 2)).toBe(0);
    expect(nextFocusIndex(1, 2)).toBe(1);
  });

  it('falls back to the previous line when the last one was removed', () => {
    expect(nextFocusIndex(2, 2)).toBe(1);
  });

  it('returns null when the cart is empty', () => {
    expect(nextFocusIndex(0, 0)).toBeNull();
  });
});
