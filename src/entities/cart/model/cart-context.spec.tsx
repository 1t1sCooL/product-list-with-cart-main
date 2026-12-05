import { describe, expect, it } from 'vitest';
import { mount } from '../../../shared/testing/render';
import { products } from '../../product';
import { CartProvider, useCart, type CartApi } from './cart-context';

const [waffle, brulee] = products;

const Probe = ({ onRender }: { onRender: (cart: CartApi) => void }) => {
  const cart = useCart();
  onRender(cart);
  return (
    <div>
      <output>{cart.itemCount}</output>
      <button type="button" onClick={() => cart.add(waffle)}>add</button>
      <button type="button" onClick={() => cart.increment(waffle.id)}>inc</button>
      <button type="button" onClick={() => cart.decrement(waffle.id)}>dec</button>
      <button type="button" onClick={() => cart.remove(waffle.id)}>remove</button>
      <button type="button" onClick={() => cart.reset()}>reset</button>
    </div>
  );
};

const setup = (initialState?: Parameters<typeof CartProvider>[0]['initialState']) => {
  let latest!: CartApi;
  const utils = mount(
    <CartProvider initialState={initialState}>
      <Probe onRender={(cart) => (latest = cart)} />
    </CartProvider>,
  );
  return { ...utils, cart: () => latest };
};

describe('CartProvider / useCart', () => {
  it('starts empty', () => {
    const { cart } = setup();
    expect(cart().lines).toEqual([]);
    expect(cart().itemCount).toBe(0);
    expect(cart().totalCents).toBe(0);
  });

  it('accepts an initial state', () => {
    const { cart } = setup([{ product: brulee, quantity: 4 }]);
    expect(cart().itemCount).toBe(4);
    expect(cart().totalCents).toBe(2800);
    expect(cart().quantityOf('creme-brulee')).toBe(4);
  });

  it('exposes actions that re-render consumers with derived totals', async () => {
    const { cart, user, getByText } = setup();
    await user.click(getByText('add'));
    await user.click(getByText('inc'));
    await user.click(getByText('inc'));
    expect(cart().quantityOf('waffle')).toBe(3);
    expect(cart().totalCents).toBe(1950);
    expect(getByText('3', { selector: 'output' })).toBeTruthy();

    await user.click(getByText('dec'));
    expect(cart().itemCount).toBe(2);

    await user.click(getByText('remove'));
    expect(cart().lines).toEqual([]);
  });

  it('reset clears every line', async () => {
    const { cart, user, getByText } = setup([
      { product: waffle, quantity: 1 },
      { product: brulee, quantity: 2 },
    ]);
    await user.click(getByText('reset'));
    expect(cart().itemCount).toBe(0);
  });

  it('throws a helpful error outside the provider', () => {
    const Orphan = () => {
      useCart();
      return null;
    };
    expect(() => mount(<Orphan />)).toThrow('useCart must be used inside <CartProvider>');
  });
});
