import { describe, expect, it } from 'vitest';
import { formatPrice, toCents } from './money';

describe('toCents', () => {
  it('converts dollars to integer cents', () => {
    expect(toCents(6.5)).toBe(650);
    expect(toCents(7)).toBe(700);
  });

  it('rounds away binary float noise', () => {
    expect(toCents(0.1 + 0.2)).toBe(30);
    expect(toCents(4.005)).toBe(401);
  });
});

describe('formatPrice', () => {
  it('formats cents as US dollars with two decimals', () => {
    expect(formatPrice(650)).toBe('$6.50');
    expect(formatPrice(4650)).toBe('$46.50');
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('groups thousands', () => {
    expect(formatPrice(123456)).toBe('$1,234.56');
  });
});
