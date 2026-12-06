import { Separator } from '@/components/ui/separator';

export default function SeparatorDemo() {
  return (
    <div className="glass rounded-panel flex w-full max-w-sm flex-col gap-4 p-5">
      <div className="flex flex-col gap-1">
        <span className="text-small font-semibold text-ink">api.example.com</span>
        <span className="text-small text-ink-2">HTTPS check every 30 seconds</span>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4 text-small text-ink-2">
        <span>6 regions</span>
        <Separator orientation="vertical" />
        <span>Alerts on</span>
        <Separator orientation="vertical" />
        <span>Public</span>
      </div>
    </div>
  );
}
