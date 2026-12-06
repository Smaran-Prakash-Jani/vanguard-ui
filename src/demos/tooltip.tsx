import { CopyIcon, PauseIcon, RotateCwIcon } from 'lucide-react';
import { IconButton } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const ACTIONS = [
  { label: 'Check now', icon: <RotateCwIcon /> },
  { label: 'Pause monitor', icon: <PauseIcon /> },
  { label: 'Copy URL', icon: <CopyIcon /> },
];

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <div className="glass flex gap-1 rounded-panel p-1.5">
        {ACTIONS.map((a) => (
          <Tooltip key={a.label}>
            <TooltipTrigger render={<IconButton aria-label={a.label} />}>{a.icon}</TooltipTrigger>
            <TooltipContent>{a.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
