import { Select as BaseSelect } from '@base-ui/react/select';
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
import { cn, cnState } from '@/lib/utils';
import { inputClass } from '@/components/ui/input';
import { groupLabelClass, itemSurface, popupSurface, positionerClass, separatorClass } from '@/lib/surfaces';

/** Pick one value from a list. Pass `items` to Select so the trigger can show the chosen label. */
export const Select = BaseSelect.Root;
export const SelectGroup = BaseSelect.Group;

export function SelectTrigger({ className, children, ...props }: BaseSelect.Trigger.Props) {
  return (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      className={cnState(
        cn(
          inputClass,
          'flex cursor-pointer items-center justify-between gap-2 text-left data-popup-open:shadow-[inset_0_0_0_1px_var(--vg-line-strong)]',
        ),
        className,
      )}
      {...props}
    >
      {children}
      <BaseSelect.Icon className="flex text-ink-2">
        <ChevronsUpDownIcon className="size-4" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

export function SelectValue({ className, ...props }: BaseSelect.Value.Props) {
  return (
    <BaseSelect.Value
      data-slot="select-value"
      className={cnState('truncate data-placeholder:text-ink-3', className)}
      {...props}
    />
  );
}

export interface SelectContentProps extends BaseSelect.Popup.Props {
  sideOffset?: number;
  /** Line the chosen item up over the trigger, like a native macOS menu. On by default. */
  alignItemWithTrigger?: boolean;
}

export function SelectContent({
  className,
  children,
  sideOffset = 6,
  alignItemWithTrigger = true,
  ...props
}: SelectContentProps) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner className={positionerClass} sideOffset={sideOffset} alignItemWithTrigger={alignItemWithTrigger}>
        <BaseSelect.Popup
          data-slot="select-content"
          className={cnState(
            cn(
              popupSurface,
              'min-w-(--anchor-width) data-[side=none]:min-w-[calc(var(--anchor-width)+1rem)]',
              'data-[side=none]:data-starting-style:scale-100 data-[side=none]:data-starting-style:opacity-100',
            ),
            className,
          )}
          {...props}
        >
          <BaseSelect.List className="max-h-(--available-height) scroll-py-1 overflow-y-auto">{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export function SelectItem({ className, children, ...props }: BaseSelect.Item.Props) {
  return (
    <BaseSelect.Item data-slot="select-item" className={cnState(cn(itemSurface, 'pr-8'), className)} {...props}>
      <BaseSelect.ItemText className="truncate">{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="absolute right-2.5 flex">
        <CheckIcon className="text-gel!" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

export function SelectGroupLabel({ className, ...props }: BaseSelect.GroupLabel.Props) {
  return <BaseSelect.GroupLabel className={cnState(groupLabelClass, className)} {...props} />;
}

export function SelectSeparator({ className, ...props }: BaseSelect.Separator.Props) {
  return <BaseSelect.Separator className={cnState(separatorClass, className)} {...props} />;
}
