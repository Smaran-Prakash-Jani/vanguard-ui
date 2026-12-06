'use client';

import type { ReactNode } from 'react';
import { Toast } from '@base-ui/react/toast';
import { CircleAlertIcon, CircleCheckIcon, XIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Brief confirmations that something happened ("Monitor paused"). Wrap the app once in
 * ToastProvider, then call `useToast().add({ title, description, type })` anywhere inside it.
 * type: "success" | "error" | undefined. Toasts are announced to screen readers.
 */
export function ToastProvider({ children, timeout = 5000 }: { children: ReactNode; timeout?: number }) {
  return (
    <Toast.Provider timeout={timeout}>
      {children}
      <Toast.Portal>
        <Toast.Viewport className="fixed right-4 bottom-4 z-(--vg-z-toast) mx-auto w-[calc(100vw-2rem)] sm:right-6 sm:bottom-6 sm:w-90">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

export const useToast = Toast.useToastManager;

const ICONS: Record<string, ReactNode> = {
  success: <CircleCheckIcon aria-hidden className="size-4 text-good" />,
  error: <CircleAlertIcon aria-hidden className="size-4 text-bad" />,
};

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root
      key={toast.id}
      toast={toast}
      className={cn(
        'glass glass-3 rounded-panel text-ink select-none',
        '[--gap:0.625rem] [--peek:0.625rem] [--scale:calc(max(0,1-(var(--toast-index)*0.06)))] [--shrink:calc(1-var(--scale))]',
        '[--height:var(--toast-frontmost-height,var(--toast-height))]',
        '[--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))]',
        'absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom h-(--height) data-expanded:h-(--toast-height)',
        '[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))]',
        'data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))]',
        'after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[""]',
        'data-starting-style:[transform:translateY(150%)] data-ending-style:opacity-0 data-limited:opacity-0',
        '[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]',
        'data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]',
        'data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]',
        '[transition:transform_0.45s_var(--vg-ease-out),opacity_0.45s,height_0.15s]',
      )}
    >
      <Toast.Content className="flex items-start gap-3 overflow-hidden p-4 transition-opacity duration-200 data-behind:opacity-0 data-expanded:opacity-100">
        {toast.type && ICONS[toast.type] && <span className="mt-0.5 flex">{ICONS[toast.type]}</span>}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <Toast.Title className="text-small font-semibold text-ink" />
          <Toast.Description className="text-small text-ink-2" />
        </div>
        <Toast.Close
          aria-label="Dismiss"
          className="-m-1 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[0.375rem] text-ink-2 hover:bg-white/6 hover:text-ink focus-ring"
        >
          <XIcon className="size-3.5" />
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}
