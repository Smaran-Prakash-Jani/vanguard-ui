import { Stat } from '@/components/ui/stat';

export default function StatDemo() {
  return (
    <div className="glass rounded-panel grid w-full max-w-2xl gap-6 p-6 sm:grid-cols-3">
      <Stat label="Uptime, 30 days" value="99.97%" delta={{ value: '0.02 pts', direction: 'up', good: true }} />
      <Stat label="p95 response" value="184 ms" delta={{ value: '12%', direction: 'down', good: true, label: 'faster' }} />
      <Stat label="Open incidents" value="2" delta={{ value: '1', direction: 'up', good: false, label: 'more than yesterday' }} />
    </div>
  );
}
