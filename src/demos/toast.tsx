'use client';

import { Button } from '@/components/ui/button';
import { ToastProvider, useToast } from '@/components/ui/toast';

function Actions() {
  const toast = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button
        onClick={() =>
          toast.add({
            title: 'Monitor paused',
            description: 'Checkout API won’t be checked until you resume it.',
            type: 'success',
          })
        }
      >
        Pause monitor
      </Button>
      <Button
        onClick={() =>
          toast.add({ title: 'Couldn’t reach Slack', description: 'Reconnect Slack in Settings, then try again.', type: 'error' })
        }
      >
        Send test alert
      </Button>
    </div>
  );
}

export default function ToastDemo() {
  return (
    <ToastProvider>
      <Actions />
    </ToastProvider>
  );
}
