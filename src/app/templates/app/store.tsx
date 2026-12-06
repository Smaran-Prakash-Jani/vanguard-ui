'use client';

import { createContext, use, useMemo, useState, type ReactNode } from 'react';
import { INCIDENTS, MONITORS, type Incident, type Monitor } from '../_nightjar/data';

interface Store {
  monitors: Monitor[];
  incidents: Incident[];
  add: (m: Pick<Monitor, 'name' | 'url' | 'interval'>) => void;
  setPaused: (ids: string[], paused: boolean) => void;
  remove: (ids: string[]) => void;
  resolve: (id: number) => void;
  /** The monitor shown in the details sheet, from anywhere in the app. */
  openId: string | null;
  open: (id: string | null) => void;
  /** The New monitor dialog, opened from the header, ⌘K or an empty state. */
  creating: boolean;
  setCreating: (v: boolean) => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [monitors, setMonitors] = useState(MONITORS);
  const [incidents, setIncidents] = useState(INCIDENTS);
  const [openId, open] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const value = useMemo<Store>(
    () => ({
      monitors,
      incidents,
      openId,
      open,
      creating,
      setCreating,
      add: (m) =>
        setMonitors((prev) => [
          {
            ...m,
            id: `mon_${String(prev.length + 100)}`,
            type: 'HTTP',
            status: 'up',
            regions: ['Frankfurt', 'Virginia', 'Singapore'],
            uptime: 100,
            p95: null,
            lastChecked: 0,
            team: 'Platform',
            trend: Array(24).fill(0),
          },
          ...prev,
        ]),
      setPaused: (ids, paused) =>
        setMonitors((prev) =>
          prev.map((m) =>
            ids.includes(m.id) ? { ...m, status: paused ? 'paused' : m.status === 'paused' ? 'up' : m.status } : m,
          ),
        ),
      remove: (ids) => setMonitors((prev) => prev.filter((m) => !ids.includes(m.id))),
      resolve: (id) =>
        setIncidents((prev) => prev.map((i) => (i.id === id ? { ...i, state: 'Resolved', duration: 'Just now' } : i))),
    }),
    [monitors, incidents, openId, creating],
  );
  return <Ctx value={value}>{children}</Ctx>;
}

export function useStore() {
  const s = use(Ctx);
  if (!s) throw new Error('useStore must be used inside StoreProvider');
  return s;
}
