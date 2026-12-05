import { describe, expect, it } from 'vitest';
import { designCart, mountWithCart } from '../../../entities/cart/testing/mount-with-cart';
import { products } from '../../../entities/product';
import { ProductList } from './product-list';

const selectedNames = (container: HTMLElement) =>
  [...container.querySelectorAll('.product-card--selected h2')].map((h) => h.textContent);

describe('ProductList', () => {
  it('renders every product as a list item with a heading', () => {
    const { getByRole, getAllByRole } = mountWithCart(<ProductList products={products} />);
    expect(getByRole('list').children).toHaveLength(9);
    expect(getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual(products.map((p) => p.name));
  });

  it('marks products already in the cart and shows their steppers', () => {
    const { container, getAllByRole } = mountWithCart(<ProductList products={products} />, designCart());
    expect(selectedNames(container)).toEqual(['Vanilla Bean Crème Brûlée', 'Classic Tiramisu', 'Vanilla Panna Cotta']);
    expect(getAllByRole('group').map((g) => g.querySelector('output')?.textContent)).toEqual(['4', '1', '2']);
    expect(getAllByRole('button', { name: /^Add .* to cart$/ })).toHaveLength(6);
  });

  it('selects a card as soon as its product is added', async () => {
    const { container, getByRole, user } = mountWithCart(<ProductList products={products} />);
    await user.click(getByRole('button', { name: 'Add Pistachio Baklava to cart' }));
    expect(selectedNames(container)).toEqual(['Pistachio Baklava']);
  });

  it('prioritises the first image and lazy-loads below the first row', () => {
    const { container } = mountWithCart(<ProductList products={products} />);
    const imgs = [...container.querySelectorAll('img')];
    expect(imgs[0].getAttribute('fetchpriority')).toBe('high');
    expect(imgs.map((img) => img.getAttribute('loading'))).toEqual([
      'eager',
      'eager',
      'eager',
      ...Array(6).fill('lazy'),
    ]);
  });
});
