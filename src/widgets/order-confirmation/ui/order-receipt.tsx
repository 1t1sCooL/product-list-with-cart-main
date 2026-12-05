import { CartLineInfo, CartTotal, lineTotalCents, type CartLine } from '../../../entities/cart';
import { formatPrice } from '../../../shared/lib/money';

interface OrderReceiptProps {
  lines: readonly CartLine[];
  totalCents: number;
}

export const OrderReceipt = ({ lines, totalCents }: OrderReceiptProps) => (
  <div class="order-receipt">
    <ul class="order-receipt__lines" role="list">
      {lines.map((line) => (
        <li class="order-receipt__line" key={line.product.id}>
          <img
            class="order-receipt__thumbnail"
            src={line.product.images.thumbnail}
            width={48}
            height={48}
            alt=""
            decoding="async"
          />
          <CartLineInfo line={line} showLineTotal={false} />
          <p class="order-receipt__line-total">
            <span class="sr-only">Subtotal </span>
            {formatPrice(lineTotalCents(line))}
          </p>
        </li>
      ))}
    </ul>
    <CartTotal totalCents={totalCents} />
  </div>
);
