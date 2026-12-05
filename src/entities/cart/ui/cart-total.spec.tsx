import { describe, expect, it } from 'vitest';
import { mount } from '../../../shared/testing/render';
import { CartTotal } from './cart-total';

describe('CartTotal', () => {
  it('shows the label and the formatted total', () => {
    const { container } = mount(<CartTotal totalCents={4650} />);
    expect(container.querySelector('.cart-total__label')?.textContent).toBe('Order Total');
    expect(container.querySelector('.cart-total__amount')?.textContent).toBe('$46.50');
  });

  it('reads as one sentence-like paragraph', () => {
    const { container } = mount(<CartTotal totalCents={0} />);
    expect(container.querySelector('p.cart-total')?.textContent).toBe('Order Total$0.00');
  });
});
