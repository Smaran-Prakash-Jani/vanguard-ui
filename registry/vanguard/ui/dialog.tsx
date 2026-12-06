import type { ComponentProps } from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { XIcon } from 'lucide-react';
import { cn, cnState } from '@/lib/utils';
import { Button } from '@/components/ui/button';

/** The dimmed layer behind any modal overlay. */
export const overlayBackdropClass = cn(
  'fixed inset-0 z-(--vg-z-overlay) bg-black/55',
  'transition-opacity duration-(--vg-dur-frost) ease-vg-out data-ending-style:opacity-0 data-starting-style:opacity-0',
);

/** Deep glass that frosts over as it opens: the blur animates in with the fade. */
export const frostPopupClass = cn(
  'glass glass-3 text-ink outline-none',
  'transition-[opacity,scale,translate,backdrop-filter,-webkit-backdrop-filter] duration-(--vg-dur-frost) ease-vg-out',
  'data-starting-style:opacity-0 data-starting-style:[-webkit-backdrop-filter:blur(0px)] data-starting-style:[backdrop-filter:blur(0px)]',
  'data-ending-style:opacity-0 data-ending-style:[-webkit-backdrop-filter:blur(0px)] data-ending-style:[backdrop-filter:blur(0px)]',
);

export const Dialog = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;

export interface DialogContentProps extends BaseDialog.Popup.Props {
  /** Show the close button in the corner. Turn it off only if the dialog has its own Cancel. */
  showClose?: boolean;
}

/**
 * The dialog itself: deep glass that frosts over as it opens (the blur animates in with the fade).
 * Focus is trapped, Escape closes it, and focus returns to the trigger.
 */
export function DialogContent({ className, children, showClose = true, ...props }: DialogContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className={overlayBackdropClass} />
      <BaseDialog.Viewport className="fixed inset-0 z-(--vg-z-overlay) grid place-items-center overflow-y-auto p-4">
        <BaseDialog.Popup
          data-slot="dialog"
          className={cnState(
            cn(
              frostPopupClass,
              'relative flex w-full max-w-md flex-col gap-5 rounded-overlay p-6',
              'data-ending-style:scale-[0.97] data-starting-style:scale-[0.97]',
            ),
            className,
          )}
          {...props}
        >
          {children}
          {showClose && (
            <BaseDialog.Close
              aria-label="Close"
              render={<Button variant="ghost" size="icon-sm" className="absolute top-3.5 right-3.5" />}
            >
              <XIcon />
            </BaseDialog.Close>
          )}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="dialog-header" className={cn('flex flex-col gap-1.5 pr-8', className)} {...props} />;
}

export function DialogTitle({ className, ...props }: BaseDialog.Title.Props) {
  return <BaseDialog.Title className={cnState('text-title-3 font-semibold text-ink', className)} {...props} />;
}

export function DialogDescription({ className, ...props }: BaseDialog.Description.Props) {
  return <BaseDialog.Description className={cnState('text-small text-ink-2', className)} {...props} />;
}

export function DialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  );
}
