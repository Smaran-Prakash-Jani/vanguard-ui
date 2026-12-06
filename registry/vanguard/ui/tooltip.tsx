import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { cnState } from '@/lib/utils';
import { positionerClass } from '@/lib/surfaces';

/**
 * A short label on hover or focus. Put one TooltipProvider near the root so neighbouring
 * tooltips open instantly once one is showing. Never put essential information only in a tooltip.
 */
export function TooltipProvider({ delay = 400, ...props }: BaseTooltip.Provider.Props) {
  return <BaseTooltip.Provider delay={delay} {...props} />;
}

export const Tooltip = BaseTooltip.Root;
export const TooltipTrigger = BaseTooltip.Trigger;

export interface TooltipContentProps extends BaseTooltip.Popup.Props {
  side?: BaseTooltip.Positioner.Props['side'];
  sideOffset?: number;
}

/** Tooltips are small and short-lived, so they are solid rather than glass. */
export function TooltipContent({ className, side = 'top', sideOffset = 8, ...props }: TooltipContentProps) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner className={positionerClass} side={side} sideOffset={sideOffset}>
        <BaseTooltip.Popup
          data-slot="tooltip"
          className={cnState(
            [
              'z-(--vg-z-tooltip) max-w-64 origin-(--transform-origin) rounded-[0.4375rem] bg-surface-3 px-2 py-1 text-caption text-ink',
              'shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_0_0_1px_var(--vg-line-strong)]',
              'transition-[opacity,scale] duration-(--vg-dur-press) ease-vg-out',
              'data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0',
              'data-instant:transition-none',
            ],
            className,
          )}
          {...props}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}
