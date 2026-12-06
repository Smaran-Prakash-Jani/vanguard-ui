import type { ComponentProps } from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { CheckIcon } from 'lucide-react';
import { cn, cnState } from '@/lib/utils';
import { groupLabelClass, itemSurface, popupSurface, positionerClass, separatorClass } from '@/lib/surfaces';

/** A list of actions behind a button. Arrow keys move, typing jumps to an item, Escape closes. */
export const Menu = BaseMenu.Root;
export const MenuTrigger = BaseMenu.Trigger;
export const MenuGroup = BaseMenu.Group;
export const MenuRadioGroup = BaseMenu.RadioGroup;

export interface MenuContentProps extends BaseMenu.Popup.Props {
  side?: BaseMenu.Positioner.Props['side'];
  align?: BaseMenu.Positioner.Props['align'];
  sideOffset?: number;
}

export function MenuContent({ className, side = 'bottom', align = 'start', sideOffset = 6, ...props }: MenuContentProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner className={positionerClass} side={side} align={align} sideOffset={sideOffset}>
        <BaseMenu.Popup data-slot="menu" className={cnState(cn(popupSurface, 'min-w-48'), className)} {...props} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export interface MenuItemProps extends BaseMenu.Item.Props {
  /** "danger" for destructive actions. Still name the action plainly: "Delete monitor". */
  variant?: 'default' | 'danger';
}

export function MenuItem({ className, variant = 'default', ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item
      data-slot="menu-item"
      className={cnState(
        cn(itemSurface, variant === 'danger' && 'text-bad data-highlighted:bg-bad/14 [&_svg]:text-bad'),
        className,
      )}
      {...props}
    />
  );
}

export function MenuCheckboxItem({ className, children, ...props }: BaseMenu.CheckboxItem.Props) {
  return (
    <BaseMenu.CheckboxItem className={cnState(cn(itemSurface, 'pr-8'), className)} {...props}>
      {children}
      <BaseMenu.CheckboxItemIndicator className="absolute right-2.5 flex">
        <CheckIcon className="text-gel!" />
      </BaseMenu.CheckboxItemIndicator>
    </BaseMenu.CheckboxItem>
  );
}

export function MenuRadioItem({ className, children, ...props }: BaseMenu.RadioItem.Props) {
  return (
    <BaseMenu.RadioItem className={cnState(cn(itemSurface, 'pr-8'), className)} {...props}>
      {children}
      <BaseMenu.RadioItemIndicator className="absolute right-3 flex">
        <span className="size-1.5 rounded-full bg-gel" />
      </BaseMenu.RadioItemIndicator>
    </BaseMenu.RadioItem>
  );
}

export function MenuGroupLabel({ className, ...props }: BaseMenu.GroupLabel.Props) {
  return <BaseMenu.GroupLabel className={cnState(groupLabelClass, className)} {...props} />;
}

export function MenuSeparator({ className, ...props }: BaseMenu.Separator.Props) {
  return <BaseMenu.Separator className={cnState(separatorClass, className)} {...props} />;
}

/** A keyboard shortcut shown at the end of an item. Decorative: the shortcut must also work. */
export function MenuShortcut({ className, ...props }: ComponentProps<'span'>) {
  return <span aria-hidden className={cn('ml-auto pl-4 text-caption text-ink-2', className)} {...props} />;
}
