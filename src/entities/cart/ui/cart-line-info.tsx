import { formatPrice } from '../../../shared/lib/money';
import { lineTotalCents, type CartLine } from '../model/cart';
import './cart-line-info.css';

interface CartLineInfoProps {
  line: CartLine;
  /** The cart shows the line total inline; the order receipt shows it in its own column. */
  showLineTotal: boolean;
}

export const CartLineInfo = ({ line, showLineTotal }: CartLineInfoProps) => (
  <div class="cart-line-info">
    <p class="cart-line-info__name">{line.product.name}</p>
    <p class="cart-line-info__meta">
      <span class="cart-line-info__quantity">
        {line.quantity}x<span class="sr-only"> quantity,</span>
      </span>
      <span class="cart-line-info__unit-price">
        <span aria-hidden="true">@ </span>
        <span class="sr-only">at </span>
        {formatPrice(line.product.priceCents)}
        <span class="sr-only"> each</span>
      </span>
      {showLineTotal && (
        <span class="cart-line-info__total">
          <span class="sr-only">, subtotal </span>
          {formatPrice(lineTotalCents(line))}
        </span>
      )}
    </p>
  </div>
);
