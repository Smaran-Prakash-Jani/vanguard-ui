'use client';

import { useState, type ReactNode } from 'react';
import { MenuIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Backdrop } from '@/components/ui/backdrop';
import { IconButton } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';

export interface AppShellProps {
  /** Sidebar contents (SidebarHeader, SidebarSection…). Rendered in a glass column, or a sheet on small screens. */
  sidebar: ReactNode;
  /** The bar above the content: page title, search, actions. */
  header?: ReactNode;
  /** Shown in the small-screen top bar next to the menu button. */
  brand?: ReactNode;
  children: ReactNode;
  /** Fill a parent element instead of the window, e.g. inside a preview frame. Renders no <main>, since the page has one. */
  contained?: boolean;
  className?: string;
}

/** The frame of an app: rim-lit backdrop, glass sidebar, content. On phones the sidebar becomes a sheet. */
export function AppShell({ sidebar, header, brand, children, contained = false, className }: AppShellProps) {
  const [open, setOpen] = useState(false);
  return (
    <div
      data-slot="app-shell"
      className={cn('relative isolate flex gap-3 p-3', contained ? 'h-full overflow-hidden' : 'min-h-dvh', className)}
    >
      <Backdrop lighting="rim" fixed={!contained} intensity={0.9} />
      <aside
        className={cn(
          'glass hidden w-60 shrink-0 flex-col gap-6 overflow-y-auto rounded-overlay p-3 text-small lg:flex',
          contained ? 'h-full' : 'sticky top-3 h-[calc(100dvh-1.5rem)]',
        )}
      >
        {sidebar}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <header className="flex flex-col gap-3">
          <div className="flex items-center gap-2 lg:hidden">
            <IconButton aria-label="Open navigation" variant="secondary" onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
            {brand}
          </div>
          {header}
        </header>
        {contained ? (
          <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto">{children}</div>
        ) : (
          <main className="flex min-w-0 flex-1 flex-col gap-3">{children}</main>
        )}
      </div>
      <Sheet side="left" open={open} onOpenChange={setOpen}>
        <SheetContent
          side="left"
          className="text-small"
          onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}
        >
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <div className="flex flex-1 flex-col gap-6">{sidebar}</div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
