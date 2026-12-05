import { useEffect, useRef } from 'hono/jsx/dom';

/** Index of the line to focus once line `removedIndex` is gone, or null when the cart is empty. */
export const nextFocusIndex = (removedIndex: number, remaining: number): number | null =>
  remaining === 0 ? null : Math.min(removedIndex, remaining - 1);

/**
 * Removing a line deletes the focused "remove" button. Focus moves to the next
 * line's button (or the previous one for the last line), and to the cart heading
 * when nothing is left.
 */
export const useFocusAfterRemove = <List extends HTMLElement, Heading extends HTMLElement>(lineCount: number) => {
  const listRef = useRef<List>(null);
  const headingRef = useRef<Heading>(null);
  const removedIndex = useRef<number | null>(null);

  useEffect(() => {
    const removed = removedIndex.current;
    if (removed === null) return;
    removedIndex.current = null;
    const index = nextFocusIndex(removed, lineCount);
    const target =
      index === null ? headingRef.current : listRef.current?.children[index]?.querySelector<HTMLElement>('button');
    target?.focus();
  }, [lineCount]);

  const planRemoval = (index: number) => {
    removedIndex.current = index;
  };

  return { listRef, headingRef, planRemoval };
};
