import { FOCUS_TARGET_ATTR } from '../../../shared/lib/focus';
import { AddToCartIcon } from '../../../shared/ui';

interface AddToCartButtonProps {
  productName: string;
  onAdd: () => void;
}

export const AddToCartButton = ({ productName, onAdd }: AddToCartButtonProps) => (
  <button
    type="button"
    class="add-to-cart-button"
    aria-label={`Add ${productName} to cart`}
    onClick={onAdd}
    {...{ [FOCUS_TARGET_ATTR]: '' }}
  >
    <AddToCartIcon class="add-to-cart-button__icon" />
    Add to Cart
  </button>
);
