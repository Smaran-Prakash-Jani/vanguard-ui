import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const ROWS = [
  { name: 'Checkout API', status: 'good', label: 'Up', uptime: '99.99%', p95: '142 ms' },
  { name: 'Marketing site', status: 'good', label: 'Up', uptime: '100%', p95: '318 ms' },
  { name: 'Webhooks', status: 'warn', label: 'Slow', uptime: '99.82%', p95: '1,240 ms' },
  { name: 'Search', status: 'bad', label: 'Down', uptime: '98.10%', p95: '-' },
] as const;

export default function TableDemo() {
  return (
    <div className="glass rounded-panel w-full max-w-2xl overflow-x-auto p-2">
      <Table scrollLabel="Monitors table">
        <TableCaption className="sr-only">Monitors, last 30 days</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Monitor</TableHead>
            <TableHead scope="col">Status</TableHead>
            <TableHead scope="col" className="text-right">
              Uptime
            </TableHead>
            <TableHead scope="col" className="text-right">
              p95
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((r) => (
            <TableRow key={r.name}>
              <TableCell className="font-medium text-ink">{r.name}</TableCell>
              <TableCell>
                <Badge tone={r.status} dot>
                  {r.label}
                </Badge>
              </TableCell>
              <TableCell className="readout text-right">{r.uptime}</TableCell>
              <TableCell className="readout text-right">{r.p95}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
