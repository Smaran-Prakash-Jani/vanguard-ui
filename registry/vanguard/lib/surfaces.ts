import { cn } from '@/lib/utils';

/** Floating glass for menus, selects, popovers and comboboxes: depth 3, grows from its anchor. */
export const popupSurface = cn(
  'glass glass-3 rounded-panel p-1 text-ink outline-none origin-(--transform-origin)',
  'transition-[opacity,scale] duration-(--vg-dur-pop) ease-vg-out',
  'data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0',
);

/** A row inside a popup. Highlight is a solid fill: nothing inside glass is glass. */
export const itemSurface = cn(
  'relative flex cursor-default items-center gap-2 rounded-[0.625rem] px-2.5 py-1.5 text-small text-ink outline-none select-none',
  'data-highlighted:bg-surface-4 data-disabled:pointer-events-none data-disabled:opacity-45',
  '[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-ink-2',
);

export const groupLabelClass = 'px-2.5 pt-2 pb-1 text-caption font-medium text-ink-2';
export const separatorClass = '-mx-1 my-1 h-px bg-line';
export const positionerClass = 'z-(--vg-z-popover) outline-none';
