import { describe, expect, it } from 'vitest';
import { designCart, mountWithCart } from '../../../entities/cart/testing/mount-with-cart';
import { products } from '../../../entities/product';
import { flush } from '../../../shared/testing/render';
import { DessertsPage } from './desserts-page';

describe('DessertsPage', () => {
  it('has a main landmark, a single h1 and a labelled catalog region', () => {
    const { getByRole, getAllByRole } = mountWithCart(<DessertsPage products={products} />);
    expect(getByRole('main')).toBeTruthy();
    expect(getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual(['Desserts']);
    expect(getByRole('region', { name: 'Desserts' }).querySelectorAll('article')).toHaveLength(9);
    expect(getByRole('complementary', { name: 'Your Cart (0)' })).toBeTruthy();
  });

  it('opens the confirmation dialog from the cart and resets everything on "Start New Order"', async () => {
    const { container, getByRole, user } = mountWithCart(<DessertsPage products={products} />, designCart());
    const dialog = container.querySelector('dialog')!;

    await user.click(getByRole('button', { name: 'Confirm Order' }));
    await flush();
    expect(dialog.open).toBe(true);
    expect(dialog.querySelectorAll('.order-receipt__line')).toHaveLength(3);

    await user.click(getByRole('button', { name: 'Start New Order' }));
    await flush();
    expect(dialog.open).toBe(false);
    expect(getByRole('heading', { name: 'Your Cart (0)' })).toBeTruthy();
    expect(container.querySelectorAll('.product-card--selected')).toHaveLength(0);
    expect(document.activeElement).toBe(getByRole('heading', { level: 1 }));
  });
});
