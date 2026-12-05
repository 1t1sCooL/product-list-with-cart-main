import type { Child } from 'hono/jsx';
import { render } from 'hono/jsx/dom';
import { within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';

const mounted = new Set<HTMLElement>();

/** Renders a tree into a fresh container attached to `document.body`. */
export const mount = (node: Child) => {
  const container = document.createElement('div');
  document.body.append(container);
  mounted.add(container);
  render(node, container);
  return {
    container,
    user: userEvent.setup(),
    ...within(container),
  };
};

/** Lets scheduled hono re-renders and effects run. */
export const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

export const cleanup = (): void => {
  mounted.forEach((container) => container.remove());
  mounted.clear();
  document.body.innerHTML = '';
};
