'use client';

import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';

const EVENTS = ['Monitor goes down', 'Monitor recovers', 'Certificate expires soon', 'Response is slow'];

export default function CheckboxDemo() {
  const [on, setOn] = useState<string[]>(EVENTS.slice(0, 2));
  const all = on.length === EVENTS.length;
  return (
    <fieldset className="glass rounded-panel flex w-full max-w-xs flex-col gap-3 p-6">
      <legend className="sr-only">Alert me when</legend>
      <label className="flex items-center gap-3 text-small font-medium text-ink">
        <Checkbox checked={all} indeterminate={!all && on.length > 0} onCheckedChange={(c) => setOn(c ? EVENTS : [])} />
        Alert me about everything
      </label>
      <div className="flex flex-col gap-3 border-t border-line pt-3 pl-7">
        {EVENTS.map((e) => (
          <label key={e} className="flex items-center gap-3 text-small text-ink-2">
            <Checkbox
              checked={on.includes(e)}
              onCheckedChange={(c) => setOn((prev) => (c ? [...prev, e] : prev.filter((x) => x !== e)))}
            />
            {e}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
