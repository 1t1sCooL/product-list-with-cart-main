import type { Child } from 'hono/jsx';
import { createContext, useContext, useMemo, useReducer } from 'hono/jsx/dom';
import type { Product } from '../../product';
import {
  cartItemCount,
  cartReducer,
  cartTotalCents,
  emptyCart,
  quantityOf,
  type CartLine,
  type CartState,
} from './cart';

export interface CartApi {
  lines: readonly CartLine[];
  itemCount: number;
  totalCents: number;
  quantityOf: (productId: string) => number;
  add: (product: Product) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  remove: (productId: string) => void;
  reset: () => void;
}

const CartContext = createContext<CartApi | null>(null);

interface CartProviderProps {
  children: Child;
  initialState?: CartState;
}

export const CartProvider = ({ children, initialState = emptyCart }: CartProviderProps) => {
  const [lines, dispatch] = useReducer(cartReducer, initialState);

  const api = useMemo<CartApi>(
    () => ({
      lines,
      itemCount: cartItemCount(lines),
      totalCents: cartTotalCents(lines),
      quantityOf: (productId) => quantityOf(lines, productId),
      add: (product) => dispatch({ type: 'add', product }),
      increment: (productId) => dispatch({ type: 'increment', productId }),
      decrement: (productId) => dispatch({ type: 'decrement', productId }),
      remove: (productId) => dispatch({ type: 'remove', productId }),
      reset: () => dispatch({ type: 'reset' }),
    }),
    [lines],
  );

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
};

export const useCart = (): CartApi => {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used inside <CartProvider>');
  return cart;
};
