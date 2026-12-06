'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ActivityIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  PauseIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  SirenIcon,
} from 'lucide-react';
import { AppShell } from '@/components/blocks/app-shell';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { CommandPalette } from '@/components/ui/command-palette';
import { Kbd, KbdGroup } from '@/components/ui/kbd';
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuSeparator, MenuTrigger } from '@/components/ui/menu';
import { SidebarFooter, SidebarHeader, SidebarItem, SidebarSection } from '@/components/ui/sidebar';
import { ToastProvider, useToast } from '@/components/ui/toast';
import { NightjarMark } from '../_nightjar/logo';
import { TemplateBadge } from '../_nightjar/template-badge';
import { MonitorSheet } from './monitor-sheet';
import { NewMonitorDialog } from './new-monitor-dialog';
import { StoreProvider, useStore } from './store';

const BASE = '/templates/app';
const NAV = [
  { href: BASE, label: 'Dashboard', icon: <LayoutDashboardIcon /> },
  { href: `${BASE}/monitors`, label: 'Monitors', icon: <ActivityIcon /> },
  { href: `${BASE}/incidents`, label: 'Incidents', icon: <SirenIcon /> },
  { href: `${BASE}/settings`, label: 'Settings', icon: <SettingsIcon /> },
];

export function AppFrame({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <StoreProvider>
        <Frame>{children}</Frame>
      </StoreProvider>
    </ToastProvider>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { monitors, incidents, open, setCreating, setPaused } = useStore();
  const toast = useToast();
  const [searching, setSearching] = useState(false);
  const openIncidents = incidents.filter((i) => i.state !== 'Resolved').length;

  const sidebar = (
    <>
      <SidebarHeader>
        <NightjarMark />
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="truncate font-semibold text-ink">Acme</span>
          <span className="truncate text-caption text-ink-2">Team plan</span>
        </span>
      </SidebarHeader>
      <SidebarSection label="Workspace">
        {NAV.map((n) => (
          <SidebarItem key={n.href} render={<Link href={n.href} />} active={pathname === n.href}>
            {n.icon}
            <span className="flex-1">{n.label}</span>
            {n.label === 'Incidents' && openIncidents > 0 && (
              <span className="readout rounded-full bg-bad/15 px-1.5 text-caption text-bad">
                {openIncidents}
                <span className="sr-only"> open</span>
              </span>
            )}
          </SidebarItem>
        ))}
      </SidebarSection>
      <SidebarFooter>
        <TemplateBadge template="app" inline className="px-0" />
      </SidebarFooter>
    </>
  );

  const header = (
    <div className="glass flex h-14 items-center gap-2 rounded-overlay px-2.5">
      <button
        type="button"
        onClick={() => setSearching(true)}
        className="well flex h-9 min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-control pr-1.5 pl-3 text-small text-ink-2 transition-colors hover:text-ink focus-ring sm:max-w-80"
      >
        <SearchIcon aria-hidden className="size-4 shrink-0" />
        <span className="truncate">Search monitors and pages</span>
        <KbdGroup className="ml-auto hidden sm:inline-flex">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </button>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="primary" onClick={() => setCreating(true)}>
          <PlusIcon />
          <span className="hidden sm:inline">New monitor</span>
          <span className="sr-only sm:hidden">New monitor</span>
        </Button>
        <Menu>
          <MenuTrigger className="cursor-pointer rounded-full focus-ring">
            <Avatar name="Ana Ruiz" />
            <span className="sr-only">, account menu</span>
          </MenuTrigger>
          <MenuContent align="end" className="w-56">
            <MenuGroup>
              <MenuGroupLabel>ana@acme.example</MenuGroupLabel>
              <MenuItem onClick={() => router.push(`${BASE}/settings`)}>
                <SettingsIcon />
                Settings
              </MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuItem onClick={() => router.push('/templates/auth')}>
              <LogOutIcon />
              Sign out
            </MenuItem>
          </MenuContent>
        </Menu>
      </div>
    </div>
  );

  return (
    <>
      <AppShell
        sidebar={sidebar}
        header={header}
        brand={
          <span className="flex items-center gap-2 font-semibold text-ink">
            <NightjarMark /> Acme
          </span>
        }
      >
        {children}
      </AppShell>
      <CommandPalette
        open={searching}
        onOpenChange={setSearching}
        placeholder="Search monitors, pages and actions…"
        groups={[
          {
            label: 'Go to',
            items: NAV.map((n) => ({ value: n.href, label: n.label, icon: n.icon, onSelect: () => router.push(n.href) })),
          },
          {
            label: 'Actions',
            items: [
              { value: 'new', label: 'New monitor', icon: <PlusIcon />, onSelect: () => setCreating(true) },
              {
                value: 'pause-all',
                label: 'Pause all monitors',
                keywords: 'maintenance stop',
                icon: <PauseIcon />,
                onSelect: () => {
                  setPaused(
                    monitors.map((m) => m.id),
                    true,
                  );
                  toast.add({
                    title: 'All monitors paused',
                    description: 'Resume them from the Monitors page.',
                    type: 'success',
                  });
                },
              },
              { value: 'sign-out', label: 'Sign out', icon: <LogOutIcon />, onSelect: () => router.push('/templates/auth') },
            ],
          },
          {
            label: 'Monitors',
            items: monitors.map((m) => ({
              value: m.id,
              label: m.name,
              keywords: `${m.url} ${m.team}`,
              hint: m.type,
              onSelect: () => open(m.id),
            })),
          },
        ]}
      />
      <MonitorSheet />
      <NewMonitorDialog />
    </>
  );
}
