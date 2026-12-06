import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { CheckIcon, MinusIcon } from 'lucide-react';
import { cnState } from '@/lib/utils';

/** A checkbox. Wrap it in a <label> with its text. Supports `indeterminate` for "some selected". */
export function Checkbox({ className, ...props }: BaseCheckbox.Root.Props) {
  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      className={cnState(
        [
          'bg-surface-1 shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.6),inset_0_0_0_1px_var(--vg-line-control)] inline-flex size-4.5 shrink-0 cursor-pointer items-center justify-center rounded-[0.3125rem]',
          'transition-[background-color,box-shadow] duration-(--vg-dur-press) ease-vg-out focus-ring',
          'data-checked:bg-gel data-checked:shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] data-indeterminate:bg-gel',
          'data-invalid:shadow-[inset_0_0_0_1px_var(--vg-bad)] data-disabled:cursor-not-allowed data-disabled:opacity-45',
        ],
        className,
      )}
      {...props}
    >
      <BaseCheckbox.Indicator className="flex text-gel-ink data-unchecked:hidden">
        <CheckIcon className="size-3.5 in-data-indeterminate:hidden" strokeWidth={3} />
        <MinusIcon className="hidden size-3.5 in-data-indeterminate:block" strokeWidth={3} />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
