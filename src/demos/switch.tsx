import { Switch } from '@/components/ui/switch';

const CHANNELS = [
  { name: 'Email', note: 'ana@example.com', on: true },
  { name: 'SMS', note: '+1 555 0134', on: false },
  { name: 'Slack', note: '#incidents', on: true },
];

export default function SwitchDemo() {
  return (
    <div className="glass rounded-panel flex w-full max-w-sm flex-col p-2">
      {CHANNELS.map((c) => (
        <label key={c.name} className="flex items-center justify-between gap-4 rounded-[0.625rem] px-4 py-3 hover:bg-white/4">
          <span className="flex flex-col">
            <span className="text-small font-medium text-ink">{c.name}</span>
            <span className="text-caption text-ink-2">{c.note}</span>
          </span>
          <Switch defaultChecked={c.on} />
        </label>
      ))}
    </div>
  );
}
