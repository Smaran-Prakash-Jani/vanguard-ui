import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { cva, type VariantProps } from 'class-variance-authority';
import { cnState } from '@/lib/utils';

export const toggleVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-control text-small font-medium whitespace-nowrap text-ink-2',
    'transition-[background-color,color,box-shadow] duration-(--vg-dur-press) ease-vg-out hover:text-ink focus-ring',
    'data-pressed:bg-surface-4 data-pressed:text-ink data-pressed:shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]',
    'data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      size: { sm: 'h-8 min-w-8 px-2', md: 'h-9 min-w-9 px-2.5', lg: 'h-11 min-w-11 px-3' },
    },
    defaultVariants: { size: 'md' },
  },
);

export interface ToggleProps extends BaseToggle.Props, VariantProps<typeof toggleVariants> {}

/** A button that stays pressed. Give icon-only toggles an aria-label. */
export function Toggle({ size, className, ...props }: ToggleProps) {
  return <BaseToggle data-slot="toggle" className={cnState(toggleVariants({ size }), className)} {...props} />;
}
