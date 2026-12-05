import { FOCUS_TARGET_ATTR } from '../../../shared/lib/focus';
import { DecrementIcon, IncrementIcon } from '../../../shared/ui';

interface QuantityStepperProps {
  productName: string;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export const QuantityStepper = ({ productName, quantity, onIncrement, onDecrement }: QuantityStepperProps) => (
  <div class="quantity-stepper" role="group" aria-label={`${productName} quantity`}>
    <button
      type="button"
      class="quantity-stepper__button"
      aria-label={`Decrease ${productName} quantity`}
      onClick={onDecrement}
    >
      <DecrementIcon />
    </button>
    <output class="quantity-stepper__value" aria-live="polite">
      {quantity}
    </output>
    <button
      type="button"
      class="quantity-stepper__button"
      aria-label={`Increase ${productName} quantity`}
      onClick={onIncrement}
      {...{ [FOCUS_TARGET_ATTR]: '' }}
    >
      <IncrementIcon />
    </button>
  </div>
);
