// Fake, deterministic data for the Nightjar templates. Same output on the server and in the browser.

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Status = 'up' | 'slow' | 'down' | 'paused';
export type CheckType = 'HTTP' | 'Keyword' | 'TCP' | 'Heartbeat';

export interface Monitor {
  id: string;
  name: string;
  url: string;
  type: CheckType;
  status: Status;
  interval: number; // seconds
  regions: string[];
  uptime: number; // percent, 30 days
  p95: number | null; // ms
  lastChecked: number; // seconds ago
  team: string;
  trend: number[]; // p95 per hour, 24 points
}

export const REGIONS = ['Frankfurt', 'London', 'Virginia', 'São Paulo', 'Mumbai', 'Singapore'];

const SEED: [string, string, CheckType, string][] = [
  ['Checkout API', 'https://api.acme.example/v2/checkout/health', 'HTTP', 'Payments'],
  ['Marketing site', 'https://acme.example', 'Keyword', 'Growth'],
  ['Web app', 'https://app.acme.example', 'HTTP', 'Platform'],
  ['Webhooks', 'https://hooks.acme.example/health', 'HTTP', 'Platform'],
  ['Search', 'https://search.acme.example/ping', 'HTTP', 'Platform'],
  ['Auth service', 'https://auth.acme.example/health', 'HTTP', 'Platform'],
  ['Postgres primary', 'db-1.internal.acme.example:5432', 'TCP', 'Platform'],
  ['Nightly billing job', 'heartbeat/billing-nightly', 'Heartbeat', 'Payments'],
  ['Docs', 'https://docs.acme.example', 'Keyword', 'Growth'],
  ['Status page', 'https://status.acme.example', 'HTTP', 'Platform'],
  ['Image CDN', 'https://img.acme.example/health.png', 'HTTP', 'Platform'],
  ['Payments webhook relay', 'https://relay.acme.example/health', 'HTTP', 'Payments'],
  ['Mobile API', 'https://m.acme.example/v1/health', 'HTTP', 'Mobile'],
  ['Push notifications', 'https://push.acme.example/health', 'HTTP', 'Mobile'],
  ['Redis cache', 'cache-1.internal.acme.example:6379', 'TCP', 'Platform'],
  ['Email sender', 'heartbeat/email-queue', 'Heartbeat', 'Growth'],
  ['Pricing page', 'https://acme.example/pricing', 'Keyword', 'Growth'],
  ['Admin console', 'https://admin.acme.example', 'HTTP', 'Platform'],
  ['Export worker', 'heartbeat/export-worker', 'Heartbeat', 'Platform'],
  ['Partner API', 'https://partners.acme.example/health', 'HTTP', 'Payments'],
  ['Invoices PDF service', 'https://pdf.acme.example/health', 'HTTP', 'Payments'],
  ['Signup flow', 'https://app.acme.example/signup', 'Keyword', 'Growth'],
  ['Data warehouse sync', 'heartbeat/warehouse-sync', 'Heartbeat', 'Data'],
  ['Analytics ingest', 'https://ingest.acme.example/health', 'HTTP', 'Data'],
];

const STATUS_OVERRIDES: Record<number, Status> = { 3: 'slow', 4: 'down', 18: 'paused', 13: 'slow' };

export const MONITORS: Monitor[] = SEED.map(([name, url, type, team], i) => {
  const r = rng(1000 + i);
  const status = STATUS_OVERRIDES[i] ?? 'up';
  const base = type === 'TCP' ? 18 + r() * 20 : type === 'Heartbeat' ? 0 : 110 + r() * 260;
  const trend = Array.from({ length: 24 }, (_, h) => {
    const wave = Math.sin((h / 24) * Math.PI * 2 + i) * base * 0.12;
    const spike = status === 'slow' ? base * (2.6 + (h > 18 ? 1.2 : 0) + r() * 0.4) : 0;
    return Math.max(4, Math.round(base + wave + (r() - 0.5) * base * 0.15 + spike));
  });
  const uptime =
    status === 'down'
      ? 98.1
      : status === 'slow'
        ? 99.82 - r() * 0.2
        : status === 'paused'
          ? 99.5
          : 99.9 + Math.round(r() * 100) / 1000;
  return {
    id: `mon_${(i + 1).toString().padStart(3, '0')}`,
    name,
    url,
    type,
    status,
    interval: [30, 60, 60, 60, 300][i % 5]!,
    regions: REGIONS.filter((_, k) => (i + k) % 2 === 0 || k === 0).slice(0, 3 + (i % 3)),
    uptime: Math.min(100, Math.round(uptime * 100) / 100),
    p95: type === 'Heartbeat' || status === 'down' || status === 'paused' ? null : trend[23]!,
    lastChecked: status === 'paused' ? 86400 * 2 : Math.round(r() * 55) + 3,
    team,
    trend,
  };
});

/** All-monitor response time, hourly over 24 hours, and daily over 7 days. */
export const RESPONSE_24H = Array.from({ length: 24 }, (_, h) => {
  const wave = Math.sin((h / 24) * Math.PI * 2 - 1.2);
  const spike = h === 14 ? 140 : h === 15 ? 60 : 0;
  return {
    x: `${String(h).padStart(2, '0')}:00`,
    p95: Math.round(176 + wave * 26 + ((h * 13) % 11) + spike),
    p50: Math.round(94 + wave * 14 + ((h * 7) % 5)),
  };
});

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const RESPONSE_7D = Array.from({ length: 28 }, (_, i) => {
  const r = rng(77 + i);
  const wave = Math.sin((i / 4) * Math.PI * 2 - 1.2);
  return {
    x: `${DAYS[Math.floor(i / 4)]} ${String((i % 4) * 6).padStart(2, '0')}:00`,
    p95: Math.round(184 + wave * 22 + r() * 18 + (i === 9 ? 120 : 0)),
    p50: Math.round(97 + wave * 12 + r() * 6),
  };
});

export const INCIDENTS_PER_WEEK = [3, 1, 4, 2, 0, 2, 5, 1, 1, 0, 2, 1].map((value, i) => ({ label: `W${i + 37}`, value }));

export type IncidentState = 'Investigating' | 'Identified' | 'Monitoring' | 'Resolved';
export interface Incident {
  id: number;
  title: string;
  monitor: string;
  state: IncidentState;
  started: string;
  duration: string;
  updates: number;
}

export const INCIDENTS: Incident[] = [
  {
    id: 148,
    title: 'Search returns 503 from all regions',
    monitor: 'Search',
    state: 'Investigating',
    started: 'Today, 14:02',
    duration: '38 min so far',
    updates: 2,
  },
  {
    id: 147,
    title: 'Webhooks slower than 1 s in Singapore',
    monitor: 'Webhooks',
    state: 'Monitoring',
    started: 'Today, 09:41',
    duration: '5 h so far',
    updates: 3,
  },
  {
    id: 146,
    title: 'Mobile API p95 above 800 ms',
    monitor: 'Mobile API',
    state: 'Resolved',
    started: 'Yesterday, 22:10',
    duration: '24 min',
    updates: 4,
  },
  {
    id: 145,
    title: 'Certificate for img.acme.example renewed late',
    monitor: 'Image CDN',
    state: 'Resolved',
    started: '2 Dec, 06:00',
    duration: '1 h 12 min',
    updates: 2,
  },
  {
    id: 144,
    title: 'Checkout API 502s after deploy',
    monitor: 'Checkout API',
    state: 'Resolved',
    started: '29 Nov, 17:35',
    duration: '9 min',
    updates: 3,
  },
  {
    id: 143,
    title: 'Nightly billing job missed its heartbeat',
    monitor: 'Nightly billing job',
    state: 'Resolved',
    started: '27 Nov, 02:00',
    duration: '2 h 5 min',
    updates: 5,
  },
  {
    id: 142,
    title: 'Auth service timeouts in São Paulo',
    monitor: 'Auth service',
    state: 'Resolved',
    started: '24 Nov, 11:48',
    duration: '17 min',
    updates: 2,
  },
];

export const MEMBERS = [
  { name: 'Ana Ruiz', email: 'ana@acme.example', role: 'Owner' },
  { name: 'Kofi Mensah', email: 'kofi@acme.example', role: 'Admin' },
  { name: 'Mei Tanaka', email: 'mei@acme.example', role: 'Member' },
  { name: 'Priya Shah', email: 'priya@acme.example', role: 'Member' },
];

export const STATUS_LABEL: Record<Status, string> = { up: 'Up', slow: 'Slow', down: 'Down', paused: 'Paused' };
export const STATUS_TONE: Record<Status, 'good' | 'warn' | 'bad' | 'neutral'> = {
  up: 'good',
  slow: 'warn',
  down: 'bad',
  paused: 'neutral',
};

export function formatAgo(s: number) {
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86400)} days ago`;
}

export function formatMs(ms: number) {
  return ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${ms} ms`;
}

export function formatInterval(s: number) {
  return s < 60 ? `${s} s` : `${s / 60} min`;
}
