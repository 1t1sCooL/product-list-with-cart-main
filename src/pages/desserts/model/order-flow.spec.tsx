import { describe, expect, it } from 'vitest';
import { designCart, mountWithCart } from '../../../entities/cart/testing/mount-with-cart';
import { useOrderFlow } from './order-flow';

const Harness = () => {
  const { isConfirmed, headingRef, confirmOrder, startNewOrder } = useOrderFlow<HTMLHeadingElement>();
  return (
    <div>
      <h1 tabindex={-1} ref={headingRef}>
        Heading
      </h1>
      <output>{isConfirmed ? 'confirmed' : 'shopping'}</output>
      <button type="button" onClick={confirmOrder}>
        confirm
      </button>
      <button type="button" onClick={startNewOrder}>
        new
      </button>
    </div>
  );
};

describe('useOrderFlow', () => {
  it('starts in the shopping state', () => {
    const { container } = mountWithCart(<Harness />, designCart());
    expect(container.querySelector('output')?.textContent).toBe('shopping');
  });

  it('confirmOrder switches to the confirmed state without touching the cart', async () => {
    const { container, getByText, user, cart } = mountWithCart(<Harness />, designCart());
    await user.click(getByText('confirm'));
    expect(container.querySelector('output')?.textContent).toBe('confirmed');
    expect(cart().itemCount).toBe(7);
  });

  it('startNewOrder empties the cart, leaves the confirmed state and focuses the heading', async () => {
    const { container, getByText, getByRole, user, cart } = mountWithCart(<Harness />, designCart());
    await user.click(getByText('confirm'));
    await user.click(getByText('new'));
    expect(cart().itemCount).toBe(0);
    expect(container.querySelector('output')?.textContent).toBe('shopping');
    expect(document.activeElement).toBe(getByRole('heading', { name: 'Heading' }));
  });

  it('does not move focus on the initial render or on confirm', async () => {
    const { getByText, user } = mountWithCart(<Harness />, designCart());
    expect(document.activeElement).toBe(document.body);
    await user.click(getByText('confirm'));
    expect(document.activeElement).toBe(getByText('confirm'));
  });
});
