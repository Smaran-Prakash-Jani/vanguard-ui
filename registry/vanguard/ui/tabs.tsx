import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { cn, cnState } from '@/lib/utils';

export const Tabs = ({ className, ...props }: BaseTabs.Root.Props) => (
  <BaseTabs.Root data-slot="tabs" className={cnState('flex flex-col gap-4', className)} {...props} />
);

/** The tab row: a well with a solid indicator that slides to the active tab. */
export function TabsList({ className, children, ...props }: BaseTabs.List.Props) {
  return (
    <BaseTabs.List
      data-slot="tabs-list"
      className={cnState('well relative z-0 inline-flex w-fit items-center gap-0.5 rounded-control p-1', className)}
      {...props}
    >
      {children}
      <BaseTabs.Indicator
        className={cn(
          'absolute top-(--active-tab-top) left-0 -z-1 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left)',
          'rounded-[0.3125rem] bg-surface-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]',
          'transition-[translate,width] duration-(--vg-dur-pop) ease-vg-out',
        )}
      />
    </BaseTabs.List>
  );
}

export function TabsTab({ className, ...props }: BaseTabs.Tab.Props) {
  return (
    <BaseTabs.Tab
      data-slot="tabs-tab"
      className={cnState(
        [
          'inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[0.3125rem] px-3 text-small font-medium whitespace-nowrap text-ink-2',
          'transition-colors duration-(--vg-dur-press) hover:text-ink data-active:text-ink focus-ring',
          'data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:size-4',
        ],
        className,
      )}
      {...props}
    />
  );
}

export function TabsPanel({ className, ...props }: BaseTabs.Panel.Props) {
  return <BaseTabs.Panel data-slot="tabs-panel" className={cnState('outline-none focus-ring', className)} {...props} />;
}
