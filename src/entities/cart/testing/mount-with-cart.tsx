import type { Child } from 'hono/jsx';
import { mount } from '../../../shared/testing/render';
import { products } from '../../product';
import { CartProvider, useCart, type CartApi } from '../model/cart-context';
import type { CartState } from '../model/cart';

export const productById = (id: string) => {
  const product = products.find((p) => p.id === id);
  if (!product) throw new Error(`Unknown product ${id}`);
  return product;
};

/** The cart from the design: 1× tiramisu, 4× crème brûlée, 2× panna cotta ($46.50). */
export const designCart = (): CartState => [
  { product: productById('tiramisu'), quantity: 1 },
  { product: productById('creme-brulee'), quantity: 4 },
  { product: productById('panna-cotta'), quantity: 2 },
];

const CartSpy = ({ onChange }: { onChange: (cart: CartApi) => void }) => {
  onChange(useCart());
  return null;
};

/** Mounts `node` inside a CartProvider and exposes the latest cart API. */
export const mountWithCart = (node: Child, initialState?: CartState) => {
  let latest!: CartApi;
  const utils = mount(
    <CartProvider initialState={initialState}>
      <CartSpy onChange={(cart) => (latest = cart)} />
      {node}
    </CartProvider>,
  );
  return { ...utils, cart: () => latest };
};
