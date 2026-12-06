import { BellOffIcon, PinIcon } from 'lucide-react';
import { Toggle } from '@/components/ui/toggle';

export default function ToggleDemo() {
  return (
    <div className="glass flex items-center gap-1 rounded-panel p-1.5">
      <Toggle defaultPressed>
        <PinIcon />
        Pin
      </Toggle>
      <Toggle>
        <BellOffIcon />
        Mute
      </Toggle>
    </div>
  );
}
