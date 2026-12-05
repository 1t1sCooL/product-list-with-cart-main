import { describe, expect, it, vi } from 'vitest';
import { designCart, mountWithCart, productById } from '../../../entities/cart/testing/mount-with-cart';
import { RemoveFromCartButton } from './remove-from-cart-button';

const brulee = productById('creme-brulee');

describe('RemoveFromCartButton', () => {
  it('has an accessible, product-specific name and a decorative icon', () => {
    const { getByRole } = mountWithCart(<RemoveFromCartButton product={brulee} />, designCart());
    const button = getByRole('button', { name: 'Remove Vanilla Bean Crème Brûlée from cart' });
    expect(button.getAttribute('type')).toBe('button');
    expect(button.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('removes the whole line regardless of quantity', async () => {
    const { getByRole, user, cart } = mountWithCart(<RemoveFromCartButton product={brulee} />, designCart());
    expect(cart().quantityOf('creme-brulee')).toBe(4);
    await user.click(getByRole('button'));
    expect(cart().quantityOf('creme-brulee')).toBe(0);
    expect(cart().lines.map((l) => l.product.id)).toEqual(['tiramisu', 'panna-cotta']);
  });

  it('notifies the caller before removing', async () => {
    const countsSeen: number[] = [];
    const onBeforeRemove = vi.fn(() => countsSeen.push(utils.cart().itemCount));
    const utils = mountWithCart(<RemoveFromCartButton product={brulee} onBeforeRemove={onBeforeRemove} />, designCart());
    await utils.user.click(utils.getByRole('button'));
    expect(onBeforeRemove).toHaveBeenCalledOnce();
    expect(countsSeen).toEqual([7]);
  });
});
