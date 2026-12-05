import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../shared/testing/render';
import { QuantityStepper } from './quantity-stepper';

const setup = () => {
  const onIncrement = vi.fn();
  const onDecrement = vi.fn();
  const utils = mount(
    <QuantityStepper productName="Pistachio Baklava" quantity={3} onIncrement={onIncrement} onDecrement={onDecrement} />,
  );
  return { ...utils, onIncrement, onDecrement };
};

describe('QuantityStepper', () => {
  it('is a labelled group with the current quantity in a live region', () => {
    const { getByRole } = setup();
    const group = getByRole('group', { name: 'Pistachio Baklava quantity' });
    const output = group.querySelector('output')!;
    expect(output.textContent).toBe('3');
    expect(output.getAttribute('aria-live')).toBe('polite');
  });

  it('has named decrease / increase buttons', async () => {
    const { getByRole, user, onIncrement, onDecrement } = setup();
    await user.click(getByRole('button', { name: 'Increase Pistachio Baklava quantity' }));
    await user.click(getByRole('button', { name: 'Decrease Pistachio Baklava quantity' }));
    await user.click(getByRole('button', { name: 'Decrease Pistachio Baklava quantity' }));
    expect(onIncrement).toHaveBeenCalledTimes(1);
    expect(onDecrement).toHaveBeenCalledTimes(2);
  });

  it('marks the increase button as the focus target', () => {
    const { getByRole } = setup();
    expect(getByRole('button', { name: /Increase/ }).hasAttribute('data-focus-target')).toBe(true);
    expect(getByRole('button', { name: /Decrease/ }).hasAttribute('data-focus-target')).toBe(false);
  });

  it('buttons never submit a form', () => {
    const { getAllByRole } = setup();
    expect(getAllByRole('button').every((b) => b.getAttribute('type') === 'button')).toBe(true);
  });
});
