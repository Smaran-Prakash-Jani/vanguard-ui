import { Kbd, KbdGroup } from '@/components/ui/kbd';

export default function KbdDemo() {
  return (
    <div className="glass rounded-panel flex flex-col gap-3 px-6 py-5 text-small text-ink-2">
      <p className="flex items-center gap-2">
        Search
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </p>
      <p className="flex items-center gap-2">
        Pause the selected monitors
        <Kbd>P</Kbd>
      </p>
    </div>
  );
}
