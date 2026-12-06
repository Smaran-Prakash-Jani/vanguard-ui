'use client';

import type { ComponentProps } from 'react';
import { useRender } from '@base-ui/react/use-render';
import { mergeProps } from '@base-ui/react/merge-props';
import { cn } from '@/lib/utils';

/** App navigation: a column of glass on the page backdrop. Collapse it into a Sheet on small screens. */
export function Sidebar({ className, ...props }: ComponentProps<'aside'>) {
  return (
    <aside
      data-slot="sidebar"
      className={cn('glass flex w-60 shrink-0 flex-col gap-6 rounded-overlay p-3 text-small', className)}
      {...props}
    />
  );
}

export function SidebarHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex items-center gap-2.5 px-2 pt-1', className)} {...props} />;
}

export interface SidebarSectionProps extends ComponentProps<'nav'> {
  /** A short heading for the group. Also names the navigation landmark. */
  label?: string;
}

export function SidebarSection({ label, className, children, ...props }: SidebarSectionProps) {
  return (
    <nav aria-label={label} className={cn('flex flex-col gap-0.5', className)} {...props}>
      {label && <h2 className="px-2.5 pb-1.5 text-caption font-medium text-ink-2">{label}</h2>}
      {children}
    </nav>
  );
}

export interface SidebarItemProps extends useRender.ComponentProps<'a'> {
  active?: boolean;
}

/** One destination. Use `render={<Link href="…" />}` with Next.js. The current page gets a gel mark. */
export function SidebarItem({ render, active, className, ...props }: SidebarItemProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>(
      {
        'aria-current': active ? 'page' : undefined,
        className: cn(
          'relative flex h-9 items-center gap-2.5 rounded-[0.625rem] px-2.5 text-ink-2 transition-colors',
          'hover:bg-white/6 hover:text-ink focus-ring [&_svg]:size-4 [&_svg]:shrink-0',
          active &&
            'bg-surface-4 text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] before:absolute before:inset-y-2.5 before:-left-3 before:w-0.5 before:rounded-full before:bg-gel',
          className,
        ),
      },
      props,
    ),
  });
}

export function SidebarFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mt-auto flex flex-col gap-2', className)} {...props} />;
}
