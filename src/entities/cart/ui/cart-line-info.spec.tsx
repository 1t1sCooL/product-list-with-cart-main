import { describe, expect, it } from 'vitest';
import { mount } from '../../../shared/testing/render';
import { products } from '../../product';
import { CartLineInfo } from './cart-line-info';

const brulee = products.find((p) => p.id === 'creme-brulee')!;
const line = { product: brulee, quantity: 4 };

const visibleText = (el: Element) => {
  const clone = el.cloneNode(true) as Element;
  clone.querySelectorAll('.sr-only').forEach((node) => node.remove());
  return clone.textContent;
};

describe('CartLineInfo', () => {
  it('shows name, quantity and unit price', () => {
    const { container } = mount(<CartLineInfo line={line} showLineTotal={false} />);
    expect(container.querySelector('.cart-line-info__name')?.textContent).toBe('Vanilla Bean Crème Brûlée');
    expect(visibleText(container.querySelector('.cart-line-info__quantity')!)).toBe('4x');
    expect(visibleText(container.querySelector('.cart-line-info__unit-price')!)).toBe('@ $7.00');
    expect(container.querySelector('.cart-line-info__total')).toBeNull();
  });

  it('adds the line total when requested', () => {
    const { container } = mount(<CartLineInfo line={line} showLineTotal />);
    expect(visibleText(container.querySelector('.cart-line-info__total')!)).toBe('$28.00');
  });

  it('reads naturally for screen readers (the "@" glyph is hidden)', () => {
    const { container } = mount(<CartLineInfo line={line} showLineTotal />);
    const meta = container.querySelector('.cart-line-info__meta')!;
    const spoken = [...meta.querySelectorAll('*')]
      .filter((el) => el.getAttribute('aria-hidden') === 'true')
      .map((el) => el.textContent);
    expect(spoken).toEqual(['@ ']);
    expect(meta.textContent?.replace(/@ /, '')).toBe('4x quantity,at $7.00 each, subtotal $28.00');
  });
});
