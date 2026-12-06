import { ActivityIcon, PlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';

export default function EmptyStateDemo() {
  return (
    <div className="glass rounded-panel w-full max-w-md p-2">
      <EmptyState
        icon={<ActivityIcon />}
        title="No monitors yet"
        description="Add the URL of a page or API and we’ll check it every minute from six regions."
        action={
          <Button variant="primary">
            <PlusIcon />
            Add your first monitor
          </Button>
        }
      />
    </div>
  );
}
