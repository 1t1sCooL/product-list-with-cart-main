import { useId } from 'hono/jsx/dom';
import { CartLineInfo, CartTotal, useCart } from '../../../entities/cart';
import { RemoveFromCartButton } from '../../../features/remove-from-cart';
import { PrimaryButton } from '../../../shared/ui';
import { useFocusAfterRemove } from '../model/focus-after-remove';
import { CarbonNeutralNote } from './carbon-neutral-note';
import { CartEmpty } from './cart-empty';
import './cart.css';

interface CartProps {
  onConfirmOrder: () => void;
}

export const Cart = ({ onConfirmOrder }: CartProps) => {
  const cart = useCart();
  const titleId = useId();
  const { listRef, headingRef, planRemoval } = useFocusAfterRemove<HTMLUListElement, HTMLHeadingElement>(
    cart.lines.length,
  );

  return (
    <aside class="cart" aria-labelledby={titleId}>
      <h2 class="cart__title" id={titleId} tabindex={-1} ref={headingRef}>
        Your Cart ({cart.itemCount})
      </h2>

      {cart.lines.length === 0 ? (
        <CartEmpty />
      ) : (
        <>
          <ul class="cart__lines" role="list" ref={listRef}>
            {cart.lines.map((line, index) => (
              <li class="cart__line" key={line.product.id}>
                <CartLineInfo line={line} showLineTotal />
                <RemoveFromCartButton product={line.product} onBeforeRemove={() => planRemoval(index)} />
              </li>
            ))}
          </ul>
          <CartTotal totalCents={cart.totalCents} />
          <CarbonNeutralNote />
          <PrimaryButton class="cart__confirm" onClick={onConfirmOrder}>
            Confirm Order
          </PrimaryButton>
        </>
      )}
    </aside>
  );
};
