import { describe, expect, it } from 'vitest';
import type { Product } from '../../product';
import {
  cartItemCount,
  cartReducer,
  cartTotalCents,
  emptyCart,
  lineTotalCents,
  quantityOf,
  type CartAction,
  type CartState,
} from './cart';

const product = (id: string, priceCents: number): Product => ({
  id,
  name: id,
  category: id,
  priceCents,
  images: { thumbnail: '', mobile: '', tablet: '', desktop: '' },
});

const tiramisu = product('tiramisu', 550);
const brulee = product('creme-brulee', 700);
const pannaCotta = product('panna-cotta', 650);

const run = (...actions: CartAction[]): CartState => actions.reduce(cartReducer, emptyCart);

const summary = (state: CartState) => state.map((line) => [line.product.id, line.quantity]);

describe('cartReducer', () => {
  it('adds a new product with quantity 1', () => {
    expect(summary(run({ type: 'add', product: tiramisu }))).toEqual([['tiramisu', 1]]);
  });

  it('adding an existing product increases its quantity instead of duplicating the line', () => {
    expect(summary(run({ type: 'add', product: tiramisu }, { type: 'add', product: tiramisu }))).toEqual([
      ['tiramisu', 2],
    ]);
  });

  it('keeps lines in the order products were first added', () => {
    const state = run(
      { type: 'add', product: tiramisu },
      { type: 'add', product: brulee },
      { type: 'add', product: pannaCotta },
      { type: 'increment', productId: 'tiramisu' },
    );
    expect(summary(state)).toEqual([
      ['tiramisu', 2],
      ['creme-brulee', 1],
      ['panna-cotta', 1],
    ]);
  });

  it('decrements and drops the line when quantity reaches zero', () => {
    const two = run({ type: 'add', product: brulee }, { type: 'increment', productId: 'creme-brulee' });
    const one = cartReducer(two, { type: 'decrement', productId: 'creme-brulee' });
    expect(summary(one)).toEqual([['creme-brulee', 1]]);
    expect(cartReducer(one, { type: 'decrement', productId: 'creme-brulee' })).toEqual([]);
  });

  it('removes a line regardless of its quantity', () => {
    const state = run(
      { type: 'add', product: tiramisu },
      { type: 'add', product: brulee },
      { type: 'increment', productId: 'creme-brulee' },
      { type: 'remove', productId: 'creme-brulee' },
    );
    expect(summary(state)).toEqual([['tiramisu', 1]]);
  });

  it('ignores increment / decrement / remove for products not in the cart', () => {
    const state = run({ type: 'add', product: tiramisu });
    expect(cartReducer(state, { type: 'increment', productId: 'nope' })).toEqual(state);
    expect(cartReducer(state, { type: 'decrement', productId: 'nope' })).toEqual(state);
    expect(cartReducer(state, { type: 'remove', productId: 'nope' })).toEqual(state);
  });

  it('reset empties the cart', () => {
    expect(cartReducer(run({ type: 'add', product: tiramisu }), { type: 'reset' })).toBe(emptyCart);
  });

  it('never mutates the previous state', () => {
    const before = run({ type: 'add', product: tiramisu });
    const snapshot = structuredClone(before);
    cartReducer(before, { type: 'increment', productId: 'tiramisu' });
    cartReducer(before, { type: 'add', product: brulee });
    expect(before).toEqual(snapshot);
  });
});

describe('selectors', () => {
  // The design's example order: 1× tiramisu, 4× crème brûlée, 2× panna cotta = $46.50, 7 items.
  const designOrder = run(
    { type: 'add', product: tiramisu },
    ...Array.from({ length: 4 }, (): CartAction => ({ type: 'add', product: brulee })),
    ...Array.from({ length: 2 }, (): CartAction => ({ type: 'add', product: pannaCotta })),
  );

  it('lineTotalCents multiplies price by quantity', () => {
    expect(designOrder.map(lineTotalCents)).toEqual([550, 2800, 1300]);
  });

  it('cartTotalCents sums all lines', () => {
    expect(cartTotalCents(designOrder)).toBe(4650);
    expect(cartTotalCents(emptyCart)).toBe(0);
  });

  it('cartItemCount sums quantities', () => {
    expect(cartItemCount(designOrder)).toBe(7);
    expect(cartItemCount(emptyCart)).toBe(0);
  });

  it('quantityOf returns 0 for products not in the cart', () => {
    expect(quantityOf(designOrder, 'creme-brulee')).toBe(4);
    expect(quantityOf(designOrder, 'waffle')).toBe(0);
  });
});
