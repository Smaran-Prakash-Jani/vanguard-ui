import { Popover as BasePopover } from '@base-ui/react/popover';
import { cn, cnState } from '@/lib/utils';
import { popupSurface, positionerClass } from '@/lib/surfaces';

/** A floating panel anchored to a trigger, for small forms and details. Escape and outside clicks close it. */
export const Popover = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;
export const PopoverClose = BasePopover.Close;

export interface PopoverContentProps extends BasePopover.Popup.Props {
  side?: BasePopover.Positioner.Props['side'];
  align?: BasePopover.Positioner.Props['align'];
  sideOffset?: number;
}

export function PopoverContent({ className, side = 'bottom', align = 'center', sideOffset = 8, ...props }: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner className={positionerClass} side={side} align={align} sideOffset={sideOffset}>
        <BasePopover.Popup
          data-slot="popover"
          className={cnState(cn(popupSurface, 'flex w-72 flex-col gap-3 p-4'), className)}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

export function PopoverTitle({ className, ...props }: BasePopover.Title.Props) {
  return <BasePopover.Title className={cnState('text-small font-semibold text-ink', className)} {...props} />;
}

export function PopoverDescription({ className, ...props }: BasePopover.Description.Props) {
  return <BasePopover.Description className={cnState('text-small text-ink-2', className)} {...props} />;
}
