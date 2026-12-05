import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../shared/testing/render';
import { AddToCartButton } from './add-to-cart-button';

describe('AddToCartButton', () => {
  it('is a non-submitting button with visible text and a product-specific name', () => {
    const { getByRole } = mount(<AddToCartButton productName="Classic Tiramisu" onAdd={() => {}} />);
    const button = getByRole('button', { name: 'Add Classic Tiramisu to cart' });
    expect(button.getAttribute('type')).toBe('button');
    expect(button.textContent).toBe('Add to Cart');
    expect(button.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('calls onAdd on click', async () => {
    const onAdd = vi.fn();
    const { getByRole, user } = mount(<AddToCartButton productName="Classic Tiramisu" onAdd={onAdd} />);
    await user.click(getByRole('button'));
    expect(onAdd).toHaveBeenCalledOnce();
  });

  it('is the focus target when the control swaps', () => {
    const { getByRole } = mount(<AddToCartButton productName="X" onAdd={() => {}} />);
    expect(getByRole('button').hasAttribute('data-focus-target')).toBe(true);
  });
});
