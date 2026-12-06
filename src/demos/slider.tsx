'use client';

import { useState } from 'react';
import { Slider } from '@/components/ui/slider';

export default function SliderDemo() {
  const [failures, setFailures] = useState(3);
  return (
    <div className="glass rounded-panel flex w-full max-w-sm flex-col gap-4 p-6">
      <div className="flex items-baseline justify-between">
        <span id="failures-label" className="text-small font-medium text-ink">
          Alert after
        </span>
        <span className="readout text-small text-ink-2">
          {failures} failed {failures === 1 ? 'check' : 'checks'}
        </span>
      </div>
      <Slider
        aria-labelledby="failures-label"
        min={1}
        max={10}
        value={failures}
        onValueChange={(v) => setFailures(v as number)}
      />
      <p className="text-caption text-ink-2">Higher numbers mean fewer false alarms, and slower alerts.</p>
    </div>
  );
}
