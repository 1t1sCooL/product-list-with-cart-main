import type { Product } from '../../product';

export interface CartLine {
  product: Product;
  quantity: number;
}

/** Lines keep the order in which products were first added. */
export type CartState = readonly CartLine[];

export type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'increment'; productId: string }
  | { type: 'decrement'; productId: string }
  | { type: 'remove'; productId: string }
  | { type: 'reset' };

export const emptyCart: CartState = [];

const changeQuantity = (state: CartState, productId: string, delta: number): CartState =>
  state.flatMap((line) => {
    if (line.product.id !== productId) return [line];
    const quantity = line.quantity + delta;
    return quantity > 0 ? [{ ...line, quantity }] : [];
  });

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'add':
      return state.some((line) => line.product.id === action.product.id)
        ? changeQuantity(state, action.product.id, 1)
        : [...state, { product: action.product, quantity: 1 }];
    case 'increment':
      return changeQuantity(state, action.productId, 1);
    case 'decrement':
      return changeQuantity(state, action.productId, -1);
    case 'remove':
      return state.filter((line) => line.product.id !== action.productId);
    case 'reset':
      return emptyCart;
  }
};

export const lineTotalCents = (line: CartLine): number => line.product.priceCents * line.quantity;

export const cartTotalCents = (state: CartState): number =>
  state.reduce((sum, line) => sum + lineTotalCents(line), 0);

export const cartItemCount = (state: CartState): number => state.reduce((sum, line) => sum + line.quantity, 0);

export const quantityOf = (state: CartState, productId: string): number =>
  state.find((line) => line.product.id === productId)?.quantity ?? 0;
