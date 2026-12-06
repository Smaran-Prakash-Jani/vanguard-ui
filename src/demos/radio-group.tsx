import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const INTERVALS = [
  { value: '30', label: 'Every 30 seconds', note: 'Pro and Team plans' },
  { value: '60', label: 'Every minute', note: 'Recommended for most APIs' },
  { value: '300', label: 'Every 5 minutes', note: 'For pages that rarely change' },
];

export default function RadioGroupDemo() {
  return (
    <div className="glass rounded-panel flex w-full max-w-xs flex-col gap-3 p-6">
      <span id="interval-label" className="text-small font-medium text-ink">
        Check interval
      </span>
      <RadioGroup aria-labelledby="interval-label" defaultValue="60">
        {INTERVALS.map((i) => (
          <label key={i.value} className="flex items-start gap-3 py-1">
            <RadioGroupItem value={i.value} className="mt-0.5" />
            <span className="flex flex-col">
              <span className="text-small text-ink">{i.label}</span>
              <span className="text-caption text-ink-2">{i.note}</span>
            </span>
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}
