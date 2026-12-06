'use client';

import { useMemo, useState } from 'react';
import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  MoreHorizontalIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  RotateCwIcon,
  SearchIcon,
  SearchXIcon,
  Trash2Icon,
  XIcon,
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button, IconButton } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { EmptyState } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@/components/ui/menu';
import {
  Pagination,
  PaginationGap,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
  pageRange,
} from '@/components/ui/pagination';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';
import { STATUS_LABEL, STATUS_TONE, formatAgo, formatInterval, formatMs, type Monitor } from '../../_nightjar/data';
import { PageHeader } from '../page-header';
import { useStore } from '../store';

const PER_PAGE = 10;
const FILTERS = [
  { label: 'All statuses', value: 'all' },
  { label: 'Up', value: 'up' },
  { label: 'Slow', value: 'slow' },
  { label: 'Down', value: 'down' },
  { label: 'Paused', value: 'paused' },
];
type SortKey = 'name' | 'uptime' | 'p95';

function SortButton({
  k,
  sort,
  onSort,
  align = 'left',
  children,
}: {
  k: SortKey;
  sort: { key: SortKey; dir: 'asc' | 'desc' };
  onSort: (k: SortKey) => void;
  align?: 'left' | 'right';
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onSort(k)}
      className={cn(
        '-mx-1.5 inline-flex cursor-pointer items-center gap-1 rounded-[0.375rem] px-1.5 py-0.5 hover:text-ink focus-ring',
        align === 'right' && 'flex-row-reverse',
      )}
    >
      {children}
      {sort.key !== k ? (
        <ArrowUpDownIcon aria-hidden className="size-3.5 opacity-60" />
      ) : sort.dir === 'asc' ? (
        <ArrowUpIcon aria-hidden className="size-3.5 text-gel" />
      ) : (
        <ArrowDownIcon aria-hidden className="size-3.5 text-gel" />
      )}
    </button>
  );
}

export function MonitorsView() {
  const { monitors, setPaused, remove, open, setCreating } = useStore();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState<{ key: SortKey; dir: 'asc' | 'desc' }>({ key: 'name', dir: 'asc' });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirm, setConfirm] = useState<string[] | null>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = monitors.filter(
      (m) =>
        (status === 'all' || m.status === status) &&
        (!q || m.name.toLowerCase().includes(q) || m.url.toLowerCase().includes(q) || m.team.toLowerCase().includes(q)),
    );
    const val = (m: Monitor) => (sort.key === 'name' ? m.name.toLowerCase() : sort.key === 'uptime' ? m.uptime : (m.p95 ?? -1));
    return filtered.sort((a, b) => {
      const x = val(a);
      const y = val(b);
      const c = x < y ? -1 : x > y ? 1 : 0;
      return sort.dir === 'asc' ? c : -c;
    });
  }, [monitors, query, status, sort]);

  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  const current = Math.min(page, pages);
  const visible = rows.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const visibleIds = visible.map((m) => m.id);
  const allOnPage = visibleIds.length > 0 && visibleIds.every((id) => selected.has(id));
  const someOnPage = visibleIds.some((id) => selected.has(id));
  const ids = [...selected].filter((id) => monitors.some((m) => m.id === id));

  const toggle = (id: string, on: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  const sortBy = (key: SortKey) =>
    setSort((s) =>
      s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: key === 'name' ? 'asc' : 'desc' },
    );
  const ariaSort = (key: SortKey) => (sort.key === key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none');
  const pause = (list: string[], paused: boolean) => {
    setPaused(list, paused);
    toast.add({
      title: `${list.length === 1 ? 'Monitor' : `${list.length} monitors`} ${paused ? 'paused' : 'resumed'}`,
      type: 'success',
    });
  };
  const clearFilters = () => {
    setQuery('');
    setStatus('all');
    setPage(1);
  };

  return (
    <>
      <PageHeader
        title="Monitors"
        description={`${monitors.length} monitors, ${monitors.filter((m) => m.status === 'paused').length} paused`}
      />
      <Card className="min-w-0 gap-4 p-3 sm:p-4">
        {ids.length > 0 ? (
          <div
            role="toolbar"
            aria-label="Bulk actions"
            className="flex min-h-9 flex-wrap items-center gap-2 rounded-control bg-gel-soft px-3 py-1.5"
          >
            <span className="readout mr-auto text-small font-medium text-ink">{ids.length} selected</span>
            <Button size="sm" onClick={() => pause(ids, true)}>
              <PauseIcon />
              Pause
            </Button>
            <Button size="sm" onClick={() => pause(ids, false)}>
              <PlayIcon />
              Resume
            </Button>
            <Button size="sm" variant="danger" onClick={() => setConfirm(ids)}>
              <Trash2Icon />
              Delete
            </Button>
            <IconButton size="sm" aria-label="Clear selection" onClick={() => setSelected(new Set())}>
              <XIcon />
            </IconButton>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-0 flex-1 sm:max-w-72">
              <SearchIcon
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-2"
              />
              <Input
                aria-label="Search monitors"
                placeholder="Search by name, URL or team"
                className="pl-9"
                value={query}
                onValueChange={(v) => {
                  setQuery(v);
                  setPage(1);
                }}
              />
            </div>
            <Select
              items={FILTERS}
              value={status}
              onValueChange={(v) => {
                setStatus(String(v));
                setPage(1);
              }}
            >
              <SelectTrigger aria-label="Filter by status" className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FILTERS.map((f) => (
                  <SelectItem key={f.value} value={f.value}>
                    {f.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="readout ml-auto hidden text-small text-ink-2 md:inline">
              {rows.length === monitors.length ? `${rows.length} monitors` : `${rows.length} of ${monitors.length}`}
            </span>
          </div>
        )}

        {monitors.length === 0 ? (
          <EmptyState
            title="No monitors yet"
            description="Add the address of a site or API and Nightjar will start checking it within seconds."
            action={
              <Button variant="primary" onClick={() => setCreating(true)}>
                <PlusIcon />
                Add a monitor
              </Button>
            }
          />
        ) : rows.length === 0 ? (
          <EmptyState
            icon={<SearchXIcon />}
            title="No monitors match"
            description={`Nothing matches${query ? ` “${query}”` : ''}${status !== 'all' ? ` with the status ${STATUS_LABEL[status as Monitor['status']].toLowerCase()}` : ''}.`}
            action={<Button onClick={clearFilters}>Clear filters</Button>}
          />
        ) : (
          <div className="-mx-1 overflow-x-auto px-1">
            <Table scrollLabel="Monitors">
              <TableCaption className="sr-only">
                Monitors, sorted by {sort.key === 'p95' ? 'p95 response' : sort.key}, {sort.dir}ending
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col" className="w-10">
                    <Checkbox
                      aria-label="Select all monitors on this page"
                      checked={allOnPage}
                      indeterminate={!allOnPage && someOnPage}
                      onCheckedChange={(c) => visibleIds.forEach((id) => toggle(id, c))}
                    />
                  </TableHead>
                  <TableHead scope="col" aria-sort={ariaSort('name')}>
                    <SortButton k="name" sort={sort} onSort={sortBy}>
                      Monitor
                    </SortButton>
                  </TableHead>
                  <TableHead scope="col">Status</TableHead>
                  <TableHead scope="col" aria-sort={ariaSort('uptime')} className="text-right">
                    <SortButton k="uptime" align="right" sort={sort} onSort={sortBy}>
                      Uptime
                    </SortButton>
                  </TableHead>
                  <TableHead scope="col" aria-sort={ariaSort('p95')} className="text-right">
                    <SortButton k="p95" align="right" sort={sort} onSort={sortBy}>
                      p95
                    </SortButton>
                  </TableHead>
                  <TableHead scope="col" className="hidden text-right md:table-cell">
                    Every
                  </TableHead>
                  <TableHead scope="col" className="hidden text-right lg:table-cell">
                    Last check
                  </TableHead>
                  <TableHead scope="col" className="w-10">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visible.map((m) => (
                  <TableRow key={m.id} data-selected={selected.has(m.id) || undefined} className="data-selected:bg-gel-soft/60">
                    <TableCell>
                      <Checkbox
                        aria-label={`Select ${m.name}`}
                        checked={selected.has(m.id)}
                        onCheckedChange={(c) => toggle(m.id, c)}
                      />
                    </TableCell>
                    <TableCell className="max-w-72">
                      <button
                        type="button"
                        onClick={() => open(m.id)}
                        className="-mx-1 flex max-w-full cursor-pointer flex-col rounded-[0.375rem] px-1 text-left focus-ring"
                      >
                        <span className="truncate font-medium text-ink hover:underline">{m.name}</span>
                        <span className="truncate text-caption text-ink-2">{m.url}</span>
                      </button>
                    </TableCell>
                    <TableCell>
                      <Badge tone={STATUS_TONE[m.status]} dot>
                        {STATUS_LABEL[m.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="readout text-right">{m.uptime.toFixed(2)}%</TableCell>
                    <TableCell className="readout text-right">{m.p95 ? formatMs(m.p95) : '-'}</TableCell>
                    <TableCell className="readout hidden text-right text-ink-2 md:table-cell">
                      {formatInterval(m.interval)}
                    </TableCell>
                    <TableCell className="readout hidden text-right text-ink-2 lg:table-cell">
                      {m.status === 'paused' ? '-' : formatAgo(m.lastChecked)}
                    </TableCell>
                    <TableCell>
                      <Menu>
                        <MenuTrigger render={<IconButton size="sm" aria-label={`Actions for ${m.name}`} />}>
                          <MoreHorizontalIcon />
                        </MenuTrigger>
                        <MenuContent align="end" className="w-48">
                          <MenuItem onClick={() => open(m.id)}>View details</MenuItem>
                          <MenuItem
                            disabled={m.status === 'paused'}
                            onClick={() =>
                              toast.add({ title: 'Checked just now', description: `${m.name} responded.`, type: 'success' })
                            }
                          >
                            <RotateCwIcon />
                            Check now
                          </MenuItem>
                          <MenuItem onClick={() => pause([m.id], m.status !== 'paused')}>
                            {m.status === 'paused' ? <PlayIcon /> : <PauseIcon />}
                            {m.status === 'paused' ? 'Resume' : 'Pause'}
                          </MenuItem>
                          <MenuSeparator />
                          <MenuItem variant="danger" onClick={() => setConfirm([m.id])}>
                            <Trash2Icon />
                            Delete
                          </MenuItem>
                        </MenuContent>
                      </Menu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {pages > 1 && rows.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
            <span className="readout text-small text-ink-2">
              {(current - 1) * PER_PAGE + 1}-{Math.min(current * PER_PAGE, rows.length)} of {rows.length}
            </span>
            <Pagination>
              <PaginationList>
                <li>
                  <PaginationPrevious
                    href="#"
                    aria-disabled={current === 1}
                    onClick={(e) => {
                      e.preventDefault();
                      setPage(Math.max(1, current - 1));
                    }}
                  />
                </li>
                {pageRange(current, pages).map((p, i) =>
                  p === 'gap' ? (
                    <li key={`g${i}`}>
                      <PaginationGap />
                    </li>
                  ) : (
                    <li key={p}>
                      <PaginationLink
                        href="#"
                        active={p === current}
                        onClick={(e) => {
                          e.preventDefault();
                          setPage(p);
                        }}
                      >
                        {p}
                      </PaginationLink>
                    </li>
                  ),
                )}
                <li>
                  <PaginationNext
                    href="#"
                    aria-disabled={current === pages}
                    onClick={(e) => {
                      e.preventDefault();
                      setPage(Math.min(pages, current + 1));
                    }}
                  />
                </li>
              </PaginationList>
            </Pagination>
          </div>
        )}
      </Card>

      <AlertDialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {confirm?.length === 1 ? monitors.find((m) => m.id === confirm[0])?.name : `${confirm?.length} monitors`}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Their check history and incident notes will be deleted too. This can’t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>
              Keep {confirm?.length === 1 ? 'monitor' : 'monitors'}
            </AlertDialogClose>
            <AlertDialogClose
              render={<Button variant="danger" />}
              onClick={() => {
                if (!confirm) return;
                remove(confirm);
                setSelected((prev) => new Set([...prev].filter((id) => !confirm.includes(id))));
                toast.add({
                  title: `${confirm.length === 1 ? 'Monitor' : `${confirm.length} monitors`} deleted`,
                  type: 'success',
                });
              }}
            >
              Delete {confirm?.length === 1 ? 'monitor' : 'monitors'}
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
