import type { Child } from 'hono/jsx';
import { cx } from '../../lib/cx';
import './primary-button.css';

interface PrimaryButtonProps {
  children: Child;
  onClick: () => void;
  class?: string;
}

export const PrimaryButton = ({ children, onClick, class: className }: PrimaryButtonProps) => (
  <button type="button" class={cx('primary-button', className)} onClick={onClick}>
    {children}
  </button>
);
