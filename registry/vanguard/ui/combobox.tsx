import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import { CheckIcon, ChevronDownIcon, XIcon } from 'lucide-react';
import { cn, cnState } from '@/lib/utils';
import { inputClass } from '@/components/ui/input';
import { groupLabelClass, itemSurface, popupSurface, positionerClass } from '@/lib/surfaces';

/** A text input that filters a list. Pass `items` to Combobox; render each one in ComboboxList. */
export const Combobox = BaseCombobox.Root;
export const ComboboxGroup = BaseCombobox.Group;
export const ComboboxCollection = BaseCombobox.Collection;

export interface ComboboxInputProps extends BaseCombobox.Input.Props {
  /** Show a button that clears the current value. */
  showClear?: boolean;
}

export function ComboboxInput({ className, showClear = true, ...props }: ComboboxInputProps) {
  return (
    <BaseCombobox.InputGroup className="relative flex w-full items-center">
      <BaseCombobox.Input data-slot="combobox-input" className={cnState(cn(inputClass, 'pr-16'), className)} {...props} />
      <div className="absolute right-1 flex items-center">
        {showClear && (
          <BaseCombobox.Clear
            aria-label="Clear"
            className="flex size-7 cursor-pointer items-center justify-center rounded-[0.375rem] text-ink-2 hover:bg-white/6 hover:text-ink focus-ring"
          >
            <XIcon className="size-3.5" />
          </BaseCombobox.Clear>
        )}
        <BaseCombobox.Trigger
          aria-label="Show options"
          className="flex size-7 cursor-pointer items-center justify-center rounded-[0.375rem] text-ink-2 hover:bg-white/6 hover:text-ink focus-ring"
        >
          <ChevronDownIcon className="size-4" />
        </BaseCombobox.Trigger>
      </div>
    </BaseCombobox.InputGroup>
  );
}

export interface ComboboxContentProps extends BaseCombobox.Popup.Props {
  sideOffset?: number;
  /** Shown when nothing matches the query. */
  emptyMessage?: string;
}

export function ComboboxContent({
  className,
  children,
  sideOffset = 6,
  emptyMessage = 'No matches.',
  ...props
}: ComboboxContentProps) {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner className={positionerClass} sideOffset={sideOffset}>
        <BaseCombobox.Popup
          data-slot="combobox-content"
          className={cnState(cn(popupSurface, 'w-(--anchor-width) max-h-(--available-height) overflow-y-auto'), className)}
          {...props}
        >
          <BaseCombobox.Empty className="px-2.5 py-2 text-small text-ink-2 empty:hidden">{emptyMessage}</BaseCombobox.Empty>
          {children}
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

export const ComboboxList = BaseCombobox.List;

export function ComboboxItem({ className, children, ...props }: BaseCombobox.Item.Props) {
  return (
    <BaseCombobox.Item data-slot="combobox-item" className={cnState(cn(itemSurface, 'pr-8'), className)} {...props}>
      <span className="truncate">{children}</span>
      <BaseCombobox.ItemIndicator className="absolute right-2.5 flex">
        <CheckIcon className="text-gel!" />
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
}

export function ComboboxGroupLabel({ className, ...props }: BaseCombobox.GroupLabel.Props) {
  return <BaseCombobox.GroupLabel className={cnState(groupLabelClass, className)} {...props} />;
}
