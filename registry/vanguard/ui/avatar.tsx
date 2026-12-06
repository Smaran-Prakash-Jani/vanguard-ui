import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn, cnState } from '@/lib/utils';

const avatarVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-3 font-medium text-ink-2 shadow-[inset_0_0_0_1px_var(--vg-line)] select-none',
  {
    variants: { size: { sm: 'size-6 text-[0.625rem]', md: 'size-8 text-caption', lg: 'size-11 text-small' } },
    defaultVariants: { size: 'md' },
  },
);

export interface AvatarProps extends BaseAvatar.Root.Props, VariantProps<typeof avatarVariants> {
  src?: string;
  /** The person's name. Used as alt text and for the initials fallback. */
  name: string;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}

/** A photo with an initials fallback while it loads or if it fails. */
export function Avatar({ src, name, size, className, ...props }: AvatarProps) {
  return (
    <BaseAvatar.Root data-slot="avatar" className={cnState(avatarVariants({ size }), className)} {...props}>
      {src && <BaseAvatar.Image src={src} alt={name} className="size-full object-cover" />}
      <BaseAvatar.Fallback role="img" aria-label={name}>
        <span aria-hidden>{initials(name)}</span>
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}

/** Overlapping avatars, e.g. a team. */
export function AvatarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="avatar-group" className={cn('flex -space-x-2 *:ring-2 *:ring-canvas', className)} {...props} />;
}
