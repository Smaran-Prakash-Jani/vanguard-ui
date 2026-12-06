import { cn } from '@/lib/utils';
import { CopyButton } from './copy-button';

/** Highlighted code from src/generated/code.json, in a well, with a copy button. */
export function CodeBlock({
  html,
  code,
  title,
  className,
  maxHeight = true,
}: {
  html: string;
  code: string;
  title?: string;
  className?: string;
  maxHeight?: boolean;
}) {
  return (
    <div className={cn('well relative flex min-w-0 flex-col overflow-hidden rounded-panel', className)}>
      {title && (
        <div className="flex h-10 items-center border-b border-line pr-12 pl-4 text-caption text-ink-2">
          <span className="truncate font-mono">{title}</span>
        </div>
      )}
      <CopyButton value={code} className={cn('absolute right-1.5', title ? 'top-1' : 'top-2')} />
      <div
        className={cn(
          'overflow-auto text-[0.8125rem] leading-6 [&_pre]:min-w-max [&_pre]:py-4 [&_pre]:pr-14 [&_pre]:pl-4 [&_pre]:outline-none [&_pre]:focus-visible:outline-2 [&_pre]:focus-visible:-outline-offset-2 [&_pre]:focus-visible:outline-gel [&_pre_code]:text-[length:inherit]',
          maxHeight && 'max-h-[30rem]',
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

/** A single shell command. */
export function Command({ command }: { command: string }) {
  return (
    <div className="well flex min-w-0 items-center gap-2 rounded-panel py-1.5 pr-1.5 pl-4">
      <span aria-hidden className="font-mono text-[0.8125rem] text-ink-3">
        $
      </span>
      <code
        tabIndex={0}
        className="min-w-0 flex-1 overflow-x-auto rounded-[0.25rem] py-1 text-[0.8125rem] whitespace-nowrap text-ink focus-ring [scrollbar-width:none]"
      >
        {command}
      </code>
      <CopyButton value={command} label="Copy command" />
    </div>
  );
}
