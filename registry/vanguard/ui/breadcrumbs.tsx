'use client';

import type { ComponentProps } from 'react';
import { useRender } from '@base-ui/react/use-render';
import { mergeProps } from '@base-ui/react/merge-props';
import { ChevronRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Where this page sits. The last crumb is the current page and is not a link. */
export function Breadcrumbs({ className, children, ...props }: ComponentProps<'nav'>) {
  return (
    <nav aria-label="Breadcrumb" data-slot="breadcrumbs" {...props}>
      <ol className={cn('flex flex-wrap items-center gap-1.5 text-small text-ink-2', className)}>{children}</ol>
    </nav>
  );
}

export function BreadcrumbItem({ className, ...props }: ComponentProps<'li'>) {
  return <li className={cn('inline-flex items-center gap-1.5', className)} {...props} />;
}

export function BreadcrumbLink({ render, className, ...props }: useRender.ComponentProps<'a'>) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>({ className: cn('rounded-[0.25rem] transition-colors hover:text-ink focus-ring', className) }, props),
  });
}

export function BreadcrumbPage({ className, ...props }: ComponentProps<'span'>) {
  return <span aria-current="page" className={cn('text-ink', className)} {...props} />;
}

export function BreadcrumbSeparator({ className, ...props }: ComponentProps<'li'>) {
  return (
    <li role="presentation" aria-hidden className={cn('text-ink-3 [&_svg]:size-3.5', className)} {...props}>
      <ChevronRightIcon />
    </li>
  );
}
