import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Vanguard's type sizes and radii have their own names. Without this, tailwind-merge would read
// `text-small` as a colour and drop it when `text-ink-2` comes after it.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['caption', 'small', 'body', 'lead', 'title-3', 'title-2', 'title-1', 'display'],
      radius: ['control', 'panel', 'overlay'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type StateClassName<S> = string | ((state: S) => string | undefined) | undefined;

/**
 * Merges base classes with a Base UI `className`, which may be a string or a function of the
 * component's state. Keeps the function form working instead of flattening it.
 */
export function cnState<S>(base: ClassValue, className: StateClassName<S>) {
  if (typeof className === 'function') return (state: S) => cn(base, className(state));
  return cn(base, className);
}
