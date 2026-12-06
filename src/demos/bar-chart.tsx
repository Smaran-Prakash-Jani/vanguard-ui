import { BarChart } from '@/components/charts/bar-chart';

const WEEKS = [3, 1, 4, 2, 0, 2, 5, 1, 1, 0, 2, 1];

export default function BarChartDemo() {
  return (
    <div className="glass rounded-panel flex w-full max-w-2xl flex-col gap-3 p-6">
      <h3 className="text-body font-semibold text-ink">Incidents per week</h3>
      <BarChart
        title="Incidents per week, last 12 weeks"
        valueName="Incidents"
        data={WEEKS.map((value, i) => ({ label: `W${i + 37}`, value }))}
      />
    </div>
  );
}
