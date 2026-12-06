import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { cn, cnState } from '@/lib/utils';

/** An on/off switch. Wrap it in a <label> with its text, or render it as a native button with a sibling label. */
export function Switch({ className, ...props }: BaseSwitch.Root.Props) {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      className={cnState(
        [
          'bg-surface-1 shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.6),inset_0_0_0_1px_var(--vg-line-control)] relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5',
          'transition-[background-color,box-shadow] duration-(--vg-dur-pop) ease-vg-out focus-ring',
          'data-checked:bg-gel data-checked:shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_0_14px_-2px_var(--vg-gel-soft)]',
          'data-disabled:cursor-not-allowed data-disabled:opacity-45',
        ],
        className,
      )}
      {...props}
    >
      <BaseSwitch.Thumb
        className={cn(
          'block size-4 rounded-full bg-ink-2 shadow-[0_1px_2px_rgb(0_0_0/0.5)]',
          'transition-[translate,background-color] duration-(--vg-dur-pop) ease-vg-out',
          'data-checked:translate-x-4 data-checked:bg-gel-ink',
        )}
      />
    </BaseSwitch.Root>
  );
}
