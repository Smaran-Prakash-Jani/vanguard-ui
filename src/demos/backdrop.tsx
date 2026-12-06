import { Backdrop, type Lighting } from '@/components/ui/backdrop';
import { Glass } from '@/components/ui/glass';

const SETUPS: { lighting: Lighting; note: string }[] = [
  { lighting: 'key', note: 'Key: one soft light, top left.' },
  { lighting: 'rim', note: 'Rim: a cool edge light. For apps.' },
  { lighting: 'split', note: 'Split: both. For landing pages.' },
];

export default function BackdropDemo() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      {SETUPS.map((s) => (
        <div key={s.lighting} className="relative isolate flex h-56 items-end overflow-hidden rounded-panel bg-canvas p-3">
          <Backdrop lighting={s.lighting} />
          <Glass depth={1} className="w-full px-4 py-3 text-small text-ink-2">
            {s.note}
          </Glass>
        </div>
      ))}
    </div>
  );
}
