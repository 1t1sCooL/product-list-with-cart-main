import { useCart } from '../../../entities/cart';
import type { Product } from '../../../entities/product';
import { RemoveIcon } from '../../../shared/ui';
import './remove-from-cart-button.css';

interface RemoveFromCartButtonProps {
  product: Product;
  /** Runs before the line disappears, so the caller can plan where focus goes. */
  onBeforeRemove?: () => void;
}

export const RemoveFromCartButton = ({ product, onBeforeRemove }: RemoveFromCartButtonProps) => {
  const cart = useCart();
  const remove = () => {
    onBeforeRemove?.();
    cart.remove(product.id);
  };

  return (
    <button
      type="button"
      class="remove-from-cart-button"
      aria-label={`Remove ${product.name} from cart`}
      onClick={remove}
    >
      <RemoveIcon />
    </button>
  );
};
