import { describe, expect, it } from 'vitest';
import { cx } from './cx';

describe('cx', () => {
  it('joins truthy class names with a space', () => {
    expect(cx('card', 'card--selected')).toBe('card card--selected');
  });

  it('skips false, null, undefined and empty strings', () => {
    expect(cx('card', false, null, undefined, '', 'x')).toBe('card x');
  });

  it('returns an empty string when nothing is truthy', () => {
    expect(cx(false, null)).toBe('');
  });
});
