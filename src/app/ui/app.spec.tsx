import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import { flush, mount } from '../../shared/testing/render';
import { App } from './app';

const visibleText = (el: Element | null) => {
  const clone = el!.cloneNode(true) as Element;
  clone.querySelectorAll('.sr-only').forEach((node) => node.remove());
  return clone.textContent;
};

const cartSnapshot = (cart: HTMLElement) => ({
  title: cart.querySelector('h2')?.textContent,
  lines: [...cart.querySelectorAll('.cart__line')].map((line) =>
    [line.querySelector('.cart-line-info__name')?.textContent, visibleText(line.querySelector('.cart-line-info__meta'))].join(
      ' | ',
    ),
  ),
  total: cart.querySelector('.cart-total__amount')?.textContent ?? null,
});

describe('App — full order flow (integration)', () => {
  it('builds the design order, edits it, confirms it and starts over', async () => {
    const { getByRole, container, user } = mount(<App />);
    const cart = getByRole('complementary');
    expect(cartSnapshot(cart)).toEqual({ title: 'Your Cart (0)', lines: [], total: null });

    // Build the order from the design: 1× tiramisu, 4× crème brûlée, 2× panna cotta.
    await user.click(getByRole('button', { name: 'Add Classic Tiramisu to cart' }));
    await user.click(getByRole('button', { name: 'Add Vanilla Bean Crème Brûlée to cart' }));
    for (let i = 0; i < 3; i++) await user.click(getByRole('button', { name: 'Increase Vanilla Bean Crème Brûlée quantity' }));
    await user.click(getByRole('button', { name: 'Add Vanilla Panna Cotta to cart' }));
    await user.click(getByRole('button', { name: 'Increase Vanilla Panna Cotta quantity' }));

    expect(cartSnapshot(cart)).toEqual({
      title: 'Your Cart (7)',
      lines: [
        'Classic Tiramisu | 1x@ $5.50$5.50',
        'Vanilla Bean Crème Brûlée | 4x@ $7.00$28.00',
        'Vanilla Panna Cotta | 2x@ $6.50$13.00',
      ],
      total: '$46.50',
    });
    expect(container.querySelectorAll('.product-card--selected')).toHaveLength(3);

    // Add and remove an extra dessert through both entry points.
    await user.click(getByRole('button', { name: 'Add Pistachio Baklava to cart' }));
    expect(cartSnapshot(cart).total).toBe('$50.50');
    await user.click(within(cart).getByRole('button', { name: 'Remove Pistachio Baklava from cart' }));
    expect(cartSnapshot(cart).title).toBe('Your Cart (7)');
    expect(getByRole('button', { name: 'Add Pistachio Baklava to cart' })).toBeTruthy();

    // Decrementing to zero removes the line and restores "Add to Cart".
    await user.click(getByRole('button', { name: 'Add Red Velvet Cake to cart' }));
    await user.click(getByRole('button', { name: 'Decrease Red Velvet Cake quantity' }));
    expect(cartSnapshot(cart).lines).toHaveLength(3);

    // Confirm → receipt.
    await user.click(getByRole('button', { name: 'Confirm Order' }));
    await flush();
    const dialog = getByRole('dialog', { name: 'Order Confirmed' }) as HTMLDialogElement;
    expect(dialog.open).toBe(true);
    expect(
      [...dialog.querySelectorAll('.order-receipt__line-total')].map((el) => visibleText(el)),
    ).toEqual(['$5.50', '$28.00', '$13.00']);
    expect(dialog.querySelector('.cart-total__amount')?.textContent).toBe('$46.50');

    // Start over.
    await user.click(within(dialog).getByRole('button', { name: 'Start New Order' }));
    await flush();
    expect(dialog.open).toBe(false);
    expect(cartSnapshot(cart)).toEqual({ title: 'Your Cart (0)', lines: [], total: null });
    expect(container.querySelectorAll('.product-card--selected')).toHaveLength(0);
    expect(document.activeElement).toBe(getByRole('heading', { level: 1, name: 'Desserts' }));
  });

  it('is operable with the keyboard alone', async () => {
    const { getByRole, user } = mount(<App />);
    getByRole('button', { name: 'Add Waffle with Berries to cart' }).focus();
    await user.keyboard('{Enter}');
    expect(document.activeElement).toBe(getByRole('button', { name: 'Increase Waffle with Berries quantity' }));
    await user.keyboard(' ');
    expect(getByRole('heading', { name: 'Your Cart (2)' })).toBeTruthy();
  });

  it('renders the attribution footer outside <main>', () => {
    const { getByRole } = mount(<App />);
    const footer = getByRole('contentinfo');
    expect(getByRole('main').contains(footer)).toBe(false);
  });
});
