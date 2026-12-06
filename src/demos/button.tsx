import { PauseIcon, PlusIcon, SettingsIcon } from 'lucide-react';
import { Button, IconButton } from '@/components/ui/button';

export default function ButtonDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="primary">
          <PlusIcon />
          New monitor
        </Button>
        <Button>
          <PauseIcon />
          Pause
        </Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="danger">Delete</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
        <IconButton aria-label="Settings">
          <SettingsIcon />
        </IconButton>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  );
}
