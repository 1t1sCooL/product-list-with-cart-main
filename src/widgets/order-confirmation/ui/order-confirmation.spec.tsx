import { describe, expect, it, vi } from 'vitest';
import { designCart, mountWithCart } from '../../../entities/cart/testing/mount-with-cart';
import { flush } from '../../../shared/testing/render';
import { OrderConfirmation } from './order-confirmation';

const visibleText = (el: Element | null) => {
  const clone = el!.cloneNode(true) as Element;
  clone.querySelectorAll('.sr-only').forEach((node) => node.remove());
  return clone.textContent;
};

describe('OrderConfirmation', () => {
  it('stays closed and empty until opened', () => {
    const { container } = mountWithCart(<OrderConfirmation open={false} onStartNewOrder={() => {}} />, designCart());
    const dialog = container.querySelector('dialog')!;
    expect(dialog.open).toBe(false);
    expect(dialog.children).toHaveLength(0);
  });

  it('opens as a modal labelled by its title and described by the subtitle', async () => {
    const { container, getByRole } = mountWithCart(
      <OrderConfirmation open onStartNewOrder={() => {}} />,
      designCart(),
    );
    await flush();
    const dialog = container.querySelector('dialog')!;
    expect(dialog.open).toBe(true);
    expect(getByRole('dialog', { name: 'Order Confirmed' })).toBe(dialog);
    const description = document.getElementById(dialog.getAttribute('aria-describedby')!);
    expect(description?.textContent).toBe('We hope you enjoy your food!');
  });

  it('shows a receipt with thumbnails, quantities, unit prices, subtotals and the total', async () => {
    const { container } = mountWithCart(<OrderConfirmation open onStartNewOrder={() => {}} />, designCart());
    await flush();
    const rows = [...container.querySelectorAll('.order-receipt__line')];
    expect(
      rows.map((row) => [
        row.querySelector('.cart-line-info__name')?.textContent,
        visibleText(row.querySelector('.cart-line-info__meta')),
        visibleText(row.querySelector('.order-receipt__line-total')),
      ]),
    ).toEqual([
      ['Classic Tiramisu', '1x@ $5.50', '$5.50'],
      ['Vanilla Bean Crème Brûlée', '4x@ $7.00', '$28.00'],
      ['Vanilla Panna Cotta', '2x@ $6.50', '$13.00'],
    ]);
    const thumbs = [...container.querySelectorAll<HTMLImageElement>('.order-receipt__thumbnail')];
    expect(thumbs.map((img) => img.getAttribute('src'))).toEqual(
      designCart().map((line) => line.product.images.thumbnail),
    );
    expect(container.querySelector('.order-receipt .cart-total__amount')?.textContent).toBe('$46.50');
  });

  it('closes the dialog and starts a new order from the button', async () => {
    const onStartNewOrder = vi.fn();
    const { container, getByRole, user } = mountWithCart(
      <OrderConfirmation open onStartNewOrder={onStartNewOrder} />,
      designCart(),
    );
    await flush();
    await user.click(getByRole('button', { name: 'Start New Order' }));
    await flush();
    expect(container.querySelector('dialog')?.open).toBe(false);
    expect(onStartNewOrder).toHaveBeenCalledOnce();
  });

  it('treats any other close (e.g. Esc) as starting a new order too', async () => {
    const onStartNewOrder = vi.fn();
    const { container } = mountWithCart(<OrderConfirmation open onStartNewOrder={onStartNewOrder} />, designCart());
    await flush();
    container.querySelector('dialog')!.dispatchEvent(new Event('close'));
    expect(onStartNewOrder).toHaveBeenCalledOnce();
  });
});
