import { formatPrice } from '../../../shared/lib/money';
import './cart-total.css';

interface CartTotalProps {
  totalCents: number;
}

export const CartTotal = ({ totalCents }: CartTotalProps) => (
  <p class="cart-total">
    <span class="cart-total__label">Order Total</span>
    <span class="cart-total__amount">{formatPrice(totalCents)}</span>
  </p>
);
