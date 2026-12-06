import { Badge } from '@/components/ui/badge';

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge tone="good" dot>
        Operational
      </Badge>
      <Badge tone="warn" dot>
        Degraded
      </Badge>
      <Badge tone="bad" dot>
        Down
      </Badge>
      <Badge tone="gel">New</Badge>
      <Badge>Paused</Badge>
    </div>
  );
}
