import { describe, expect, it } from 'vitest';
import { mountWithCart, productById } from '../../../entities/cart/testing/mount-with-cart';
import { AddToCart } from './add-to-cart';

const waffle = productById('waffle');

describe('AddToCart', () => {
  it('shows "Add to Cart" while the product is not in the cart', () => {
    const { getByRole, queryByRole } = mountWithCart(<AddToCart product={waffle} />);
    expect(getByRole('button', { name: 'Add Waffle with Berries to cart' })).toBeTruthy();
    expect(queryByRole('group')).toBeNull();
  });

  it('adds the product and turns into a stepper', async () => {
    const { getByRole, user, cart } = mountWithCart(<AddToCart product={waffle} />);
    await user.click(getByRole('button', { name: /Add Waffle/ }));
    expect(cart().quantityOf('waffle')).toBe(1);
    expect(getByRole('group', { name: 'Waffle with Berries quantity' }).querySelector('output')?.textContent).toBe(
      '1',
    );
  });

  it('increments and decrements through the stepper', async () => {
    const { getByRole, user, cart } = mountWithCart(<AddToCart product={waffle} />, [
      { product: waffle, quantity: 2 },
    ]);
    await user.click(getByRole('button', { name: /Increase/ }));
    expect(cart().quantityOf('waffle')).toBe(3);
    await user.click(getByRole('button', { name: /Decrease/ }));
    expect(cart().quantityOf('waffle')).toBe(2);
  });

  it('returns to "Add to Cart" when the quantity drops to zero', async () => {
    const { getByRole, user, cart } = mountWithCart(<AddToCart product={waffle} />, [
      { product: waffle, quantity: 1 },
    ]);
    await user.click(getByRole('button', { name: /Decrease/ }));
    expect(cart().lines).toEqual([]);
    expect(getByRole('button', { name: /Add Waffle/ })).toBeTruthy();
  });

  it('keeps keyboard focus when the button and the stepper swap', async () => {
    const { getByRole, user } = mountWithCart(<AddToCart product={waffle} />);
    getByRole('button', { name: /Add Waffle/ }).focus();
    await user.keyboard('{Enter}');
    expect(document.activeElement).toBe(getByRole('button', { name: /Increase/ }));

    getByRole('button', { name: /Decrease/ }).focus();
    await user.keyboard('{Enter}');
    expect(document.activeElement).toBe(getByRole('button', { name: /Add Waffle/ }));
  });

  it('keeps focus on the stepper button while changing the quantity', async () => {
    const { getByRole, user } = mountWithCart(<AddToCart product={waffle} />, [{ product: waffle, quantity: 1 }]);
    const increase = getByRole('button', { name: /Increase/ });
    increase.focus();
    await user.keyboard('{Enter}{Enter}');
    expect(document.activeElement).toBe(increase);
    expect(getByRole('group').querySelector('output')?.textContent).toBe('3');
  });

  it('reacts to cart changes made elsewhere without stealing focus', async () => {
    const { getByRole, cart } = mountWithCart(<AddToCart product={waffle} />, [{ product: waffle, quantity: 1 }]);
    cart().remove('waffle');
    await new Promise((r) => setTimeout(r));
    expect(getByRole('button', { name: /Add Waffle/ })).toBeTruthy();
    expect(document.activeElement).toBe(document.body);
  });
});
