'use client';

import { useState } from 'react';
import { ActivityIcon, BellIcon, LayoutDashboardIcon, PauseIcon, PlusIcon, SettingsIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CommandPalette, type CommandGroup } from '@/components/ui/command-palette';
import { Kbd, KbdGroup } from '@/components/ui/kbd';
import { ToastProvider, useToast } from '@/components/ui/toast';

function Palette() {
  const [open, setOpen] = useState(false);
  const toast = useToast();
  const run = (title: string) => () => toast.add({ title, type: 'success' });
  const groups: CommandGroup[] = [
    {
      label: 'Go to',
      items: [
        { value: 'dashboard', label: 'Dashboard', icon: <LayoutDashboardIcon />, onSelect: run('Opened Dashboard') },
        { value: 'monitors', label: 'Monitors', icon: <ActivityIcon />, onSelect: run('Opened Monitors') },
        {
          value: 'alerts',
          label: 'Alert rules',
          keywords: 'notifications pager',
          icon: <BellIcon />,
          onSelect: run('Opened Alert rules'),
        },
        {
          value: 'settings',
          label: 'Settings',
          keywords: 'workspace billing',
          icon: <SettingsIcon />,
          onSelect: run('Opened Settings'),
        },
      ],
    },
    {
      label: 'Actions',
      items: [
        { value: 'new', label: 'New monitor', hint: 'N', icon: <PlusIcon />, onSelect: run('New monitor') },
        {
          value: 'pause',
          label: 'Pause all monitors',
          keywords: 'maintenance stop',
          icon: <PauseIcon />,
          onSelect: run('Paused all monitors'),
        },
      ],
    },
  ];
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Search
        <KbdGroup className="ml-2">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      {/* The docs site already uses ⌘K for its own search, so this demo opens from the button only. */}
      <CommandPalette open={open} onOpenChange={setOpen} groups={groups} shortcut={false} />
    </>
  );
}

export default function CommandPaletteDemo() {
  return (
    <ToastProvider>
      <Palette />
    </ToastProvider>
  );
}
