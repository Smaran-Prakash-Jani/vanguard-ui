import { Glass } from '@/components/ui/glass';

export default function GlassDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-3">
      <Glass depth={1} className="flex h-40 flex-col justify-end gap-1 p-5">
        <span className="text-small font-semibold text-ink">Depth 1</span>
        <span className="text-caption text-ink-2">Panels and cards</span>
      </Glass>
      <Glass depth={2} className="flex h-40 flex-col justify-end gap-1 p-5">
        <span className="text-small font-semibold text-ink">Depth 2</span>
        <span className="text-caption text-ink-2">Bars and sidebars</span>
      </Glass>
      <Glass depth={3} shape="overlay" className="flex h-40 flex-col justify-end gap-1 p-5">
        <span className="text-small font-semibold text-ink">Depth 3</span>
        <span className="text-caption text-ink-2">Dialogs and menus</span>
      </Glass>
    </div>
  );
}
