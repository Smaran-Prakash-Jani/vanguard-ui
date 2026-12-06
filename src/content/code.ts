import data from '@/generated/code.json';

export interface Highlighted {
  code: string;
  html: string;
}
export interface ItemCode {
  install: string;
  dependencies: string[];
  registryDependencies: string[];
  files: (Highlighted & { path: string })[];
  usage?: Highlighted;
}

const CODE = data as unknown as { base: string; items: Record<string, ItemCode>; snippets: Record<string, Highlighted> };

export const codeFor = (slug: string) => CODE.items[slug];
export const snippet = (name: string) => CODE.snippets[name]!;
export const REGISTRY_BASE = CODE.base;
