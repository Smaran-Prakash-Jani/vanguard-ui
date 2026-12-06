'use client';

import { useState } from 'react';
import { MenuIcon } from 'lucide-react';
import { IconButton } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import type { NavGroup } from './nav';
import { Sidebar } from './sidebar';

export function MobileNav({ nav }: { nav: NavGroup[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <IconButton aria-label="Open navigation" className="lg:hidden" onClick={() => setOpen(true)}>
        <MenuIcon />
      </IconButton>
      <Sheet side="left" open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="overflow-y-auto">
          <SheetTitle className="sr-only">Documentation</SheetTitle>
          <Sidebar nav={nav} onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  );
}
