import { useEffect, useRef, useState } from 'hono/jsx/dom';
import { useCart } from '../../../entities/cart';

/**
 * Confirm → dialog → start a new order. After the reset the "Confirm Order"
 * button that opened the dialog no longer exists, so focus goes to the page
 * heading instead of being lost on <body>.
 */
export const useOrderFlow = <Heading extends HTMLElement>() => {
  const cart = useCart();
  const [isConfirmed, setConfirmed] = useState(false);
  const headingRef = useRef<Heading>(null);
  const focusHeading = useRef(false);

  useEffect(() => {
    if (!focusHeading.current) return;
    focusHeading.current = false;
    headingRef.current?.focus();
  }, [isConfirmed]);

  const confirmOrder = () => setConfirmed(true);

  const startNewOrder = () => {
    cart.reset();
    focusHeading.current = true;
    setConfirmed(false);
  };

  return { isConfirmed, headingRef, confirmOrder, startNewOrder };
};
