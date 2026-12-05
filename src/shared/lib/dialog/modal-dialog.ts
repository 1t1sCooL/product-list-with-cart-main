import { useEffect, useRef } from 'hono/jsx/dom';

/** Syncs a native <dialog> with a boolean: `showModal()` gives focus trapping, Esc and ::backdrop for free. */
export const useModalDialog = (open: boolean) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return dialogRef;
};
