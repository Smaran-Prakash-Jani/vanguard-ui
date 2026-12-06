'use client';

import type { ComponentProps } from 'react';
import { useRender } from '@base-ui/react/use-render';
import { mergeProps } from '@base-ui/react/merge-props';
import { cn } from '@/lib/utils';

/** A floating glass bar for marketing pages. Sits on the page backdrop, sticks to the top. */
export function Navbar({ className, children, ...props }: ComponentProps<'header'>) {
  return (
    <header data-slot="navbar" className={cn('sticky top-3 z-(--vg-z-sticky) px-3 sm:top-4 sm:px-6', className)} {...props}>
      <div className="glass mx-auto flex h-14 max-w-6xl items-center gap-6 rounded-overlay pr-2 pl-4 sm:pl-5">{children}</div>
    </header>
  );
}

export function NavbarLinks({ className, ...props }: ComponentProps<'nav'>) {
  return <nav data-slot="navbar-links" className={cn('hidden items-center gap-1 md:flex', className)} {...props} />;
}

export interface NavbarLinkProps extends useRender.ComponentProps<'a'> {
  active?: boolean;
}

/** A link in the bar. Use `render={<Link href="…" />}` for client-side navigation. */
export function NavbarLink({ render, active, className, ...props }: NavbarLinkProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>(
      {
        'aria-current': active ? 'page' : undefined,
        className: cn(
          'rounded-control px-3 py-1.5 text-small text-ink-2 transition-colors hover:bg-white/6 hover:text-ink focus-ring',
          active && 'text-ink',
          className,
        ),
      },
      props,
    ),
  });
}

export function NavbarActions({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="navbar-actions" className={cn('ml-auto flex items-center gap-2', className)} {...props} />;
}
