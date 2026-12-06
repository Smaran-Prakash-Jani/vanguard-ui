import type { ComponentProps } from 'react';
import { Drawer } from '@base-ui/react/drawer';
import { XIcon } from 'lucide-react';
import { cn, cnState } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { overlayBackdropClass } from '@/components/ui/dialog';

type Side = 'right' | 'left' | 'bottom';
const SWIPE: Record<Side, 'right' | 'left' | 'down'> = { right: 'right', left: 'left', bottom: 'down' };

export interface SheetProps extends Omit<Drawer.Root.Props, 'swipeDirection'> {
  /** Which edge the sheet slides in from. Swiping toward that edge closes it. */
  side?: Side;
}

/** A panel that slides in from an edge: details, filters, mobile navigation. */
export function Sheet({ side = 'right', ...props }: SheetProps) {
  return <Drawer.Root swipeDirection={SWIPE[side]} {...props} />;
}

export const SheetTrigger = Drawer.Trigger;
export const SheetClose = Drawer.Close;

const POSITION: Record<Side, string> = {
  right: cn(
    'inset-y-2 right-2 h-[calc(100dvh-1rem)] w-[min(26rem,calc(100vw-1rem))]',
    '[transform:translateX(var(--drawer-swipe-movement-x))]',
    'data-starting-style:[transform:translateX(calc(100%+1rem))] data-ending-style:[transform:translateX(calc(100%+1rem))]',
  ),
  left: cn(
    'inset-y-2 left-2 h-[calc(100dvh-1rem)] w-[min(20rem,calc(100vw-1rem))]',
    '[transform:translateX(var(--drawer-swipe-movement-x))]',
    'data-starting-style:[transform:translateX(calc(-100%-1rem))] data-ending-style:[transform:translateX(calc(-100%-1rem))]',
  ),
  bottom: cn(
    'inset-x-2 bottom-2 max-h-[85dvh]',
    '[transform:translateY(var(--drawer-swipe-movement-y))]',
    'data-starting-style:[transform:translateY(calc(100%+1rem))] data-ending-style:[transform:translateY(calc(100%+1rem))]',
  ),
};

export interface SheetContentProps extends Drawer.Popup.Props {
  side?: Side;
  showClose?: boolean;
}

export function SheetContent({ side = 'right', showClose = true, className, children, ...props }: SheetContentProps) {
  return (
    <Drawer.Portal>
      <Drawer.Backdrop className={overlayBackdropClass} />
      <Drawer.Viewport className="fixed inset-0 z-(--vg-z-overlay)">
        <Drawer.Popup
          data-slot="sheet"
          className={cnState(
            cn(
              'glass glass-3 fixed flex flex-col overflow-y-auto overscroll-contain rounded-overlay text-ink outline-none',
              'transition-transform duration-(--vg-dur-frost) ease-vg-out data-swiping:duration-0 data-swiping:select-none',
              POSITION[side],
            ),
            className,
          )}
          {...props}
        >
          <Drawer.Content className="flex flex-1 flex-col gap-6 p-6">{children}</Drawer.Content>
          {showClose && (
            <Drawer.Close
              aria-label="Close"
              render={<Button variant="ghost" size="icon-sm" className="absolute top-4 right-4" />}
            >
              <XIcon />
            </Drawer.Close>
          )}
        </Drawer.Popup>
      </Drawer.Viewport>
    </Drawer.Portal>
  );
}

export function SheetHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-1.5 pr-10', className)} {...props} />;
}

export function SheetTitle({ className, ...props }: Drawer.Title.Props) {
  return <Drawer.Title className={cnState('text-title-3 font-semibold text-ink', className)} {...props} />;
}

export function SheetDescription({ className, ...props }: Drawer.Description.Props) {
  return <Drawer.Description className={cnState('text-small text-ink-2', className)} {...props} />;
}

export function SheetFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)} {...props} />;
}
