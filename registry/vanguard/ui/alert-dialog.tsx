import type { ComponentProps } from 'react';
import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog';
import { cn, cnState } from '@/lib/utils';
import { frostPopupClass, overlayBackdropClass } from '@/components/ui/dialog';

/**
 * A dialog that asks for a decision before something irreversible. It has no close button and
 * clicking outside does nothing: the person has to choose. Name the action on the button ("Delete monitor").
 */
export const AlertDialog = BaseAlertDialog.Root;
export const AlertDialogTrigger = BaseAlertDialog.Trigger;
export const AlertDialogClose = BaseAlertDialog.Close;

export function AlertDialogContent({ className, ...props }: BaseAlertDialog.Popup.Props) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className={overlayBackdropClass} />
      <BaseAlertDialog.Viewport className="fixed inset-0 z-(--vg-z-overlay) grid place-items-center overflow-y-auto p-4">
        <BaseAlertDialog.Popup
          data-slot="alert-dialog"
          className={cnState(
            cn(
              frostPopupClass,
              'flex w-full max-w-sm flex-col gap-5 rounded-overlay p-6',
              'data-ending-style:scale-[0.97] data-starting-style:scale-[0.97]',
            ),
            className,
          )}
          {...props}
        />
      </BaseAlertDialog.Viewport>
    </BaseAlertDialog.Portal>
  );
}

export function AlertDialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-1.5', className)} {...props} />;
}

export function AlertDialogTitle({ className, ...props }: BaseAlertDialog.Title.Props) {
  return <BaseAlertDialog.Title className={cnState('text-title-3 font-semibold text-ink', className)} {...props} />;
}

export function AlertDialogDescription({ className, ...props }: BaseAlertDialog.Description.Props) {
  return <BaseAlertDialog.Description className={cnState('text-small text-ink-2', className)} {...props} />;
}

export function AlertDialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)} {...props} />;
}
