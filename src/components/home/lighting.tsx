'use client';

import { createContext, use, useState, type ReactNode } from 'react';
import { Backdrop, type Lighting } from '@/components/ui/backdrop';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';

const Ctx = createContext<{ lighting: Lighting; setLighting: (l: Lighting) => void }>({
  lighting: 'split',
  setLighting: () => {},
});

/** The page's light. The switch in the hero changes it for the whole page. */
export function LitPage({ children }: { children: ReactNode }) {
  const [lighting, setLighting] = useState<Lighting>('split');
  return (
    <Ctx value={{ lighting, setLighting }}>
      <div className="relative isolate min-h-dvh">
        <Backdrop lighting={lighting} fixed />
        {children}
      </div>
    </Ctx>
  );
}

const NOTES: Record<Lighting, string> = {
  key: 'Key light: one soft box, top left.',
  rim: 'Rim light: a cool edge, for apps.',
  split: 'Split: key and rim, for landing pages.',
  off: 'Lights off. Nothing behind the glass, so nothing to frost.',
};

export function LightSwitch() {
  const { lighting, setLighting } = use(Ctx);
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <SegmentedControl aria-label="Page lighting" value={lighting} onValueChange={(v) => setLighting(v as Lighting)}>
        <SegmentedControlItem value="key">Key</SegmentedControlItem>
        <SegmentedControlItem value="rim">Rim</SegmentedControlItem>
        <SegmentedControlItem value="split">Split</SegmentedControlItem>
        <SegmentedControlItem value="off">Off</SegmentedControlItem>
      </SegmentedControl>
      <p aria-live="polite" className="text-small text-ink-2">
        {NOTES[lighting]}
      </p>
    </div>
  );
}
