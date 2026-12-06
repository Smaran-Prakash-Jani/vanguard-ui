import { Sparkline } from '@/components/charts/sparkline';
import { Stat } from '@/components/ui/stat';

// Response time in ms, one point per hour.
const P95 = [
  182, 176, 190, 171, 168, 174, 199, 230, 214, 188, 179, 172, 169, 175, 181, 178, 170, 166, 172, 169, 174, 171, 168, 164,
];

export default function SparklineDemo() {
  return (
    <div className="glass rounded-panel w-full max-w-xs p-6">
      <Stat
        label="p95 response, 24 hours"
        value="164 ms"
        delta={{ value: '10%', direction: 'down', good: true, label: 'faster than yesterday' }}
      >
        <Sparkline
          data={P95}
          label="p95 response time over the last 24 hours: a spike to 230 ms in the morning, steady around 170 ms since."
        />
      </Stat>
    </div>
  );
}
