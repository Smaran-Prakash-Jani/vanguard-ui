'use client';

import type { ComponentProps } from 'react';
import { useRender } from '@base-ui/react/use-render';
import { mergeProps } from '@base-ui/react/merge-props';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

/** Page numbers to show: always the first, last, current and its neighbours; "gap" stands for hidden pages. */
export function pageRange(page: number, total: number): (number | 'gap')[] {
  const pages = new Set([1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total));
  const sorted = [...pages].sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1]! > 1) out.push('gap');
    out.push(p);
  });
  return out;
}

export function Pagination({ className, ...props }: ComponentProps<'nav'>) {
  return <nav aria-label="Pagination" data-slot="pagination" className={cn('flex', className)} {...props} />;
}

export function PaginationList({ className, ...props }: ComponentProps<'ul'>) {
  return <ul className={cn('flex items-center gap-1', className)} {...props} />;
}

export interface PaginationLinkProps extends useRender.ComponentProps<'a'> {
  active?: boolean;
}

/** A page link. Renders an <a>; pass `render={<button type="button" />}` for client-side paging. */
export function PaginationLink({ render, active, className, ...props }: PaginationLinkProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>(
      {
        'aria-current': active ? 'page' : undefined,
        className: cn(
          buttonVariants({ variant: active ? 'secondary' : 'ghost', size: 'icon-sm' }),
          'readout cursor-pointer',
          active && 'text-ink',
          className,
        ),
      },
      props,
    ),
  });
}

export function PaginationPrevious({ className, ...props }: PaginationLinkProps) {
  return (
    <PaginationLink className={cn('w-auto gap-1 px-2.5', className)} {...props}>
      <ChevronLeftIcon aria-hidden />
      <span className="hidden sm:inline">Previous</span>
      <span className="sr-only sm:hidden">Previous page</span>
    </PaginationLink>
  );
}

export function PaginationNext({ className, ...props }: PaginationLinkProps) {
  return (
    <PaginationLink className={cn('w-auto gap-1 px-2.5', className)} {...props}>
      <span className="hidden sm:inline">Next</span>
      <span className="sr-only sm:hidden">Next page</span>
      <ChevronRightIcon aria-hidden />
    </PaginationLink>
  );
}

export function PaginationGap() {
  return (
    <span aria-hidden className="flex size-8 items-end justify-center pb-2 text-ink-3">
      …
    </span>
  );
}
