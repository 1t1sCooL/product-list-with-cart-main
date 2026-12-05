import { useCart } from '../../../entities/cart';
import type { Product } from '../../../entities/product';
import { useKeepFocus } from '../../../shared/lib/focus';
import { AddToCartButton } from './add-to-cart-button';
import { QuantityStepper } from './quantity-stepper';
import './add-to-cart.css';

interface AddToCartProps {
  product: Product;
}

/** "Add to Cart" until the product is in the cart, then a −/+ stepper. */
export const AddToCart = ({ product }: AddToCartProps) => {
  const cart = useCart();
  const quantity = cart.quantityOf(product.id);
  const inCart = quantity > 0;
  const { containerRef, track } = useKeepFocus<HTMLDivElement>(inCart);

  const withFocus = (action: () => void) => () => {
    track();
    action();
  };

  return (
    <div class="add-to-cart" ref={containerRef}>
      {inCart ? (
        <QuantityStepper
          productName={product.name}
          quantity={quantity}
          onIncrement={withFocus(() => cart.increment(product.id))}
          onDecrement={withFocus(() => cart.decrement(product.id))}
        />
      ) : (
        <AddToCartButton productName={product.name} onAdd={withFocus(() => cart.add(product))} />
      )}
    </div>
  );
};
