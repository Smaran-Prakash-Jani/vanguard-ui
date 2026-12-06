import { Button as BaseButton } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cnState } from '@/lib/utils';

export const buttonVariants = cva(
  [
    'relative inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-control font-medium',
    'transition-[background-color,color,box-shadow,translate] duration-(--vg-dur-press) ease-vg-out',
    'focus-ring active:translate-y-px data-disabled:pointer-events-none data-disabled:opacity-45',
    '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        /* Lit from within: the one bright thing on a dark screen. */
        primary:
          'bg-ink text-canvas shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_0_0_1px_rgb(255_255_255/0.12),0_10px_28px_-14px_rgb(255_255_255/0.45)] hover:bg-white',
        secondary:
          'bg-surface-2 text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.07),inset_0_0_0_1px_var(--vg-line)] hover:bg-surface-3 data-popup-open:bg-surface-3',
        ghost: 'text-ink-2 hover:bg-white/6 hover:text-ink data-popup-open:bg-white/6 data-popup-open:text-ink',
        danger: 'bg-bad/12 text-bad shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--vg-bad)_28%,transparent)] hover:bg-bad/20',
      },
      size: {
        sm: 'h-8 px-3 text-small',
        md: 'h-9 px-4 text-small',
        lg: 'h-11 px-5 text-body',
        'icon-sm': 'size-8',
        icon: 'size-9',
        'icon-lg': 'size-11',
      },
    },
    defaultVariants: { variant: 'secondary', size: 'md' },
  },
);

export interface ButtonProps extends BaseButton.Props, VariantProps<typeof buttonVariants> {}

/** A button. Render it as a link with `render={<a href="…" />}` and `nativeButton={false}`. */
export function Button({ variant, size, className, ...props }: ButtonProps) {
  return <BaseButton data-slot="button" className={cnState(buttonVariants({ variant, size }), className)} {...props} />;
}

export interface IconButtonProps extends Omit<ButtonProps, 'size'> {
  size?: 'sm' | 'md' | 'lg';
  /** Icon-only buttons have no visible text, so the label is required. */
  'aria-label': string;
}

/** A square button holding only an icon. */
export function IconButton({ size = 'md', variant = 'ghost', ...props }: IconButtonProps) {
  const iconSize = ({ sm: 'icon-sm', md: 'icon', lg: 'icon-lg' } as const)[size];
  return <Button size={iconSize} variant={variant} {...props} />;
}
