import { useId } from 'hono/jsx/dom';
import { useCart } from '../../../entities/cart';
import { useModalDialog } from '../../../shared/lib/dialog';
import { OrderConfirmedIcon, PrimaryButton } from '../../../shared/ui';
import { OrderReceipt } from './order-receipt';
import './order-confirmation.css';

interface OrderConfirmationProps {
  open: boolean;
  /** Fires however the dialog is closed — the button or Esc both start a new order. */
  onStartNewOrder: () => void;
}

export const OrderConfirmation = ({ open, onStartNewOrder }: OrderConfirmationProps) => {
  const cart = useCart();
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useModalDialog(open);

  return (
    <dialog
      class="order-confirmation"
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onStartNewOrder}
    >
      {open && (
        <>
          <OrderConfirmedIcon class="order-confirmation__icon" />
          <h2 class="order-confirmation__title" id={titleId}>
            Order Confirmed
          </h2>
          <p class="order-confirmation__text" id={descriptionId}>
            We hope you enjoy your food!
          </p>
          <OrderReceipt lines={cart.lines} totalCents={cart.totalCents} />
          <PrimaryButton class="order-confirmation__button" onClick={() => dialogRef.current?.close()}>
            Start New Order
          </PrimaryButton>
        </>
      )}
    </dialog>
  );
};
