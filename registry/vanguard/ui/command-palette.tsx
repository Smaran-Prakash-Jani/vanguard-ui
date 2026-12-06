'use client';

import { useEffect, useId, type ReactNode } from 'react';
import { Autocomplete } from '@base-ui/react/autocomplete';
import { Dialog } from '@base-ui/react/dialog';
import { SearchIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { groupLabelClass, itemSurface } from '@/lib/surfaces';
import { frostPopupClass, overlayBackdropClass } from '@/components/ui/dialog';
import { Kbd } from '@/components/ui/kbd';

export interface Command {
  value: string;
  label: string;
  /** Extra words that should match, e.g. "theme colour" for "Change appearance". */
  keywords?: string;
  icon?: ReactNode;
  /** Short text on the right: a shortcut or what kind of item this is. */
  hint?: string;
  onSelect: () => void;
}

export interface CommandGroup {
  label: string;
  items: Command[];
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groups: CommandGroup[];
  placeholder?: string;
  /** Open with ⌘K on macOS and Ctrl+K elsewhere. On by default. */
  shortcut?: boolean;
}

/** Search everything and run it: pages, actions, settings. Opens with ⌘K. */
export function CommandPalette({
  open,
  onOpenChange,
  groups,
  placeholder = 'Search or jump to…',
  shortcut = true,
}: CommandPaletteProps) {
  const hintId = useId();

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange, shortcut]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className={overlayBackdropClass} />
        <Dialog.Viewport className="fixed inset-0 z-(--vg-z-overlay) flex justify-center px-4 pt-[12vh]">
          <Dialog.Popup
            aria-label="Command palette"
            data-slot="command-palette"
            className={cn(
              frostPopupClass,
              'flex h-fit max-h-[min(30rem,76vh)] w-full max-w-xl flex-col overflow-hidden rounded-overlay',
              'data-starting-style:-translate-y-1 data-ending-style:-translate-y-1',
            )}
          >
            <Autocomplete.Root
              open
              inline
              items={groups}
              autoHighlight="always"
              keepHighlight
              itemToStringValue={(item: Command) => `${item.label} ${item.keywords ?? ''}`}
            >
              <Autocomplete.InputGroup className="flex items-center gap-3 border-b border-line px-4">
                <SearchIcon aria-hidden className="size-4 shrink-0 text-ink-2" />
                <Autocomplete.Input
                  aria-label="Search commands"
                  aria-describedby={hintId}
                  placeholder={placeholder}
                  className="h-13 w-full bg-transparent text-body text-ink outline-none placeholder:text-ink-2"
                />
                <Kbd>Esc</Kbd>
              </Autocomplete.InputGroup>
              <Dialog.Close className="sr-only">Close command palette</Dialog.Close>
              <div className="min-h-0 flex-1 overflow-y-auto p-1.5">
                <Autocomplete.Empty className="px-3 py-8 text-center text-small text-ink-2 empty:hidden">
                  Nothing matches. Try a page name or an action like “invite”.
                </Autocomplete.Empty>
                <Autocomplete.List>
                  {(group: CommandGroup) => (
                    <Autocomplete.Group key={group.label} items={group.items} className="not-last:mb-1">
                      <Autocomplete.GroupLabel className={groupLabelClass}>{group.label}</Autocomplete.GroupLabel>
                      <Autocomplete.Collection>
                        {(item: Command) => (
                          <Autocomplete.Item
                            key={item.value}
                            value={item}
                            onClick={() => {
                              item.onSelect();
                              onOpenChange(false);
                            }}
                            className={cn(itemSurface, 'py-2')}
                          >
                            {item.icon}
                            <span className="min-w-0 flex-1 truncate">{item.label}</span>
                            {item.hint && <span className="text-caption text-ink-2">{item.hint}</span>}
                          </Autocomplete.Item>
                        )}
                      </Autocomplete.Collection>
                    </Autocomplete.Group>
                  )}
                </Autocomplete.List>
              </div>
              <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-caption text-ink-2">
                <span id={hintId} className="flex items-center gap-1.5">
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd> to move, <Kbd>Enter</Kbd> to open
                </span>
              </div>
            </Autocomplete.Root>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
