import { describe, expect, it } from 'vitest';
import { useState } from 'hono/jsx/dom';
import { mount } from '../../testing/render';
import { useModalDialog } from './modal-dialog';

const Harness = ({ initiallyOpen = false }: { initiallyOpen?: boolean }) => {
  const [open, setOpen] = useState(initiallyOpen);
  const dialogRef = useModalDialog(open);
  return (
    <div>
      <button type="button" onClick={() => setOpen(!open)}>
        toggle
      </button>
      <dialog ref={dialogRef}>content</dialog>
    </div>
  );
};

describe('useModalDialog', () => {
  it('keeps a closed dialog closed', () => {
    const { container } = mount(<Harness />);
    expect(container.querySelector('dialog')?.open).toBe(false);
  });

  it('opens on mount when requested', async () => {
    const { container } = mount(<Harness initiallyOpen />);
    await new Promise((r) => setTimeout(r));
    expect(container.querySelector('dialog')?.open).toBe(true);
  });

  it('opens and closes with the flag', async () => {
    const { container, getByText, user } = mount(<Harness />);
    const dialog = container.querySelector('dialog')!;
    await user.click(getByText('toggle'));
    expect(dialog.open).toBe(true);
    getByText('toggle').click();
    await new Promise((r) => setTimeout(r));
    expect(dialog.open).toBe(false);
  });
});
