'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SearchIcon } from 'lucide-react';
import { CommandPalette } from '@/components/ui/command-palette';
import { Kbd, KbdGroup } from '@/components/ui/kbd';
import type { NavGroup } from './nav';

/** Docs search: the kit's own command palette over every page. ⌘K / Ctrl+K. */
export function DocsSearch({ nav }: { nav: NavGroup[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const groups = nav.map((g) => ({
    label: g.title,
    items: g.items.map((i) => ({
      value: i.href,
      label: i.title,
      keywords: g.title,
      hint: g.title === 'Foundations' ? 'Foundations' : undefined,
      onSelect: () => router.push(i.href),
    })),
  }));
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="well flex h-9 cursor-pointer items-center gap-2 rounded-control pr-1.5 pl-3 text-small text-ink-2 transition-colors hover:text-ink focus-ring sm:w-56"
      >
        <SearchIcon aria-hidden className="size-4" />
        <span className="hidden sm:inline">Search docs</span>
        <span className="sr-only sm:hidden">Search docs</span>
        <KbdGroup className="ml-auto hidden sm:inline-flex">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </button>
      <CommandPalette open={open} onOpenChange={setOpen} groups={groups} placeholder="Search components and pages…" />
    </>
  );
}
