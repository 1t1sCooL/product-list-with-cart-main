import { useEffect, useRef } from 'hono/jsx/dom';

export const FOCUS_TARGET_ATTR = 'data-focus-target';

/**
 * When an interaction swaps the focused control for another one (e.g. "Add to Cart"
 * → quantity stepper), the focused node leaves the DOM and focus falls back to
 * <body>. `track` remembers that focus was inside the container; after the
 * re-render focus moves to the element marked with `data-focus-target`.
 */
export const useKeepFocus = <T extends HTMLElement>(swapKey: unknown) => {
  const containerRef = useRef<T>(null);
  const hadFocus = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!hadFocus.current || !container) return;
    hadFocus.current = false;
    if (container.contains(document.activeElement)) return;
    container.querySelector<HTMLElement>(`[${FOCUS_TARGET_ATTR}]`)?.focus();
  }, [swapKey]);

  const track = () => {
    hadFocus.current = Boolean(containerRef.current?.contains(document.activeElement));
  };

  return { containerRef, track };
};
