import { describe, expect, it, vi } from 'vitest';
import { designCart, mountWithCart } from '../../../entities/cart/testing/mount-with-cart';
import { Cart } from './cart';

const lineNames = (container: HTMLElement) =>
  [...container.querySelectorAll('.cart__line .cart-line-info__name')].map((el) => el.textContent);

describe('Cart', () => {
  describe('empty', () => {
    it('is a labelled complementary region with a zero count', () => {
      const { getByRole } = mountWithCart(<Cart onConfirmOrder={() => {}} />);
      const region = getByRole('complementary', { name: 'Your Cart (0)' });
      expect(region.querySelector('h2')?.textContent).toBe('Your Cart (0)');
    });

    it('shows the illustration and the hint, but no total or confirm button', () => {
      const { container, getByText, queryByRole } = mountWithCart(<Cart onConfirmOrder={() => {}} />);
      expect(getByText('Your added items will appear here')).toBeTruthy();
      const img = container.querySelector('.cart-empty__illustration')!;
      expect(img.getAttribute('alt')).toBe('');
      expect(img.getAttribute('src')).toMatch(/illustration-empty-cart|^data:image\/svg\+xml/);
      expect(container.querySelector('.cart-total')).toBeNull();
      expect(queryByRole('button', { name: 'Confirm Order' })).toBeNull();
    });
  });

  describe('with items', () => {
    it('lists lines in the order they were added with quantity, unit price and subtotal', () => {
      const { container, getByRole } = mountWithCart(<Cart onConfirmOrder={() => {}} />, designCart());
      expect(getByRole('heading', { name: 'Your Cart (7)' })).toBeTruthy();
      expect(lineNames(container)).toEqual(['Classic Tiramisu', 'Vanilla Bean Crème Brûlée', 'Vanilla Panna Cotta']);
      const totals = [...container.querySelectorAll('.cart-line-info__total')].map((el) =>
        el.textContent?.replace(', subtotal ', ''),
      );
      expect(totals).toEqual(['$5.50', '$28.00', '$13.00']);
    });

    it('shows the order total and the carbon-neutral note', () => {
      const { container } = mountWithCart(<Cart onConfirmOrder={() => {}} />, designCart());
      expect(container.querySelector('.cart-total__amount')?.textContent).toBe('$46.50');
      expect(container.querySelector('.carbon-neutral-note')?.textContent).toBe(
        'This is a carbon-neutral delivery',
      );
    });

    it('calls onConfirmOrder', async () => {
      const onConfirmOrder = vi.fn();
      const { getByRole, user } = mountWithCart(<Cart onConfirmOrder={onConfirmOrder} />, designCart());
      await user.click(getByRole('button', { name: 'Confirm Order' }));
      expect(onConfirmOrder).toHaveBeenCalledOnce();
    });

    it('removes a line and updates count and total', async () => {
      const { container, getByRole, user } = mountWithCart(<Cart onConfirmOrder={() => {}} />, designCart());
      await user.click(getByRole('button', { name: 'Remove Vanilla Bean Crème Brûlée from cart' }));
      expect(lineNames(container)).toEqual(['Classic Tiramisu', 'Vanilla Panna Cotta']);
      expect(getByRole('heading', { name: 'Your Cart (3)' })).toBeTruthy();
      expect(container.querySelector('.cart-total__amount')?.textContent).toBe('$18.50');
    });
  });

  describe('focus after removing a line', () => {
    it('moves to the next line’s remove button', async () => {
      const { getByRole, user } = mountWithCart(<Cart onConfirmOrder={() => {}} />, designCart());
      await user.click(getByRole('button', { name: /Remove Classic Tiramisu/ }));
      expect(document.activeElement).toBe(getByRole('button', { name: /Remove Vanilla Bean/ }));
    });

    it('moves to the previous line when the last one is removed', async () => {
      const { getByRole, user } = mountWithCart(<Cart onConfirmOrder={() => {}} />, designCart());
      await user.click(getByRole('button', { name: /Remove Vanilla Panna Cotta/ }));
      expect(document.activeElement).toBe(getByRole('button', { name: /Remove Vanilla Bean/ }));
    });

    it('moves to the cart heading when the cart becomes empty', async () => {
      const { getByRole, user } = mountWithCart(<Cart onConfirmOrder={() => {}} />, designCart().slice(0, 1));
      await user.click(getByRole('button', { name: /Remove Classic Tiramisu/ }));
      expect(document.activeElement).toBe(getByRole('heading', { name: 'Your Cart (0)' }));
    });

    it('leaves focus alone when lines change from elsewhere', async () => {
      const { cart } = mountWithCart(<Cart onConfirmOrder={() => {}} />, designCart());
      cart().remove('tiramisu');
      await new Promise((r) => setTimeout(r));
      expect(document.activeElement).toBe(document.body);
    });
  });
});
