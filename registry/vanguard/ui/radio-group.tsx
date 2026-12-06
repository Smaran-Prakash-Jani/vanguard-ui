import { Radio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { cnState } from '@/lib/utils';

/** Pick exactly one option. Arrow keys move between options. */
export function RadioGroup({ className, ...props }: BaseRadioGroup.Props) {
  return <BaseRadioGroup data-slot="radio-group" className={cnState('flex flex-col gap-3', className)} {...props} />;
}

/** One option. Wrap it in a <label> with its text. */
export function RadioGroupItem({ className, ...props }: Radio.Root.Props) {
  return (
    <Radio.Root
      data-slot="radio-group-item"
      className={cnState(
        [
          'bg-surface-1 shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.6),inset_0_0_0_1px_var(--vg-line-control)] inline-flex size-4.5 shrink-0 cursor-pointer items-center justify-center rounded-full',
          'transition-[background-color,box-shadow] duration-(--vg-dur-press) ease-vg-out focus-ring',
          'data-checked:bg-gel data-checked:shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]',
          'data-disabled:cursor-not-allowed data-disabled:opacity-45',
        ],
        className,
      )}
      {...props}
    >
      <Radio.Indicator className="size-1.5 rounded-full bg-gel-ink data-unchecked:hidden" />
    </Radio.Root>
  );
}
