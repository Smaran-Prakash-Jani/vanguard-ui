'use client';

import { useState } from 'react';
import {
  Pagination,
  PaginationGap,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
  pageRange,
} from '@/components/ui/pagination';

const TOTAL = 12;

export default function PaginationDemo() {
  const [page, setPage] = useState(4);
  const go = (p: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    setPage(Math.min(TOTAL, Math.max(1, p)));
  };
  return (
    <Pagination className="glass rounded-panel p-1.5">
      <PaginationList>
        <li>
          <PaginationPrevious href="#" onClick={go(page - 1)} aria-disabled={page === 1} />
        </li>
        {pageRange(page, TOTAL).map((p, i) =>
          p === 'gap' ? (
            <li key={`gap-${i}`}>
              <PaginationGap />
            </li>
          ) : (
            <li key={p}>
              <PaginationLink href="#" active={p === page} onClick={go(p)}>
                {p}
              </PaginationLink>
            </li>
          ),
        )}
        <li>
          <PaginationNext href="#" onClick={go(page + 1)} aria-disabled={page === TOTAL} />
        </li>
      </PaginationList>
    </Pagination>
  );
}
