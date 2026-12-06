'use client';

import { AreaChart } from '@/components/charts/area-chart';

// 24 hourly points; deterministic so the server and browser render the same chart.
const DATA = Array.from({ length: 24 }, (_, h) => {
  const wave = Math.sin((h / 24) * Math.PI * 2 - 1.2);
  const spike = h === 14 ? 140 : h === 15 ? 60 : 0;
  return {
    x: `${String(h).padStart(2, '0')}:00`,
    p50: Math.round(92 + wave * 14 + ((h * 7) % 5)),
    p95: Math.round(168 + wave * 26 + ((h * 13) % 11) + spike),
  };
});

export default function AreaChartDemo() {
  return (
    <div className="glass rounded-panel flex w-full max-w-2xl flex-col gap-3 p-6">
      <h3 className="text-body font-semibold text-ink">Response time, last 24 hours</h3>
      <AreaChart
        title="Response time, last 24 hours"
        data={DATA}
        series={[
          { key: 'p95', name: 'p95' },
          { key: 'p50', name: 'Median' },
        ]}
        formatValue={(v) => `${v} ms`}
      />
    </div>
  );
}
