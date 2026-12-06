// Highlights every demo and component source with shiki into src/generated/code.json, so the docs
// pages show real files without reading the filesystem at runtime. Run after build-registry.mjs.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createHighlighter } from 'shiki';

const root = path.resolve(import.meta.dirname, '..');
const registry = JSON.parse(readFileSync(path.join(root, 'registry.json'), 'utf8'));

// A quiet theme from the Vanguard inks: identifiers bright, syntax dim, strings in gel.
const theme = {
  name: 'vanguard',
  type: 'dark',
  colors: { 'editor.background': '#00000000', 'editor.foreground': '#ededef' },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#8d8d95' } },
    {
      scope: ['keyword', 'storage', 'storage.type', 'keyword.operator.new', 'keyword.control'],
      settings: { foreground: '#b1b1b8' },
    },
    {
      scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'],
      settings: { foreground: '#a3bdff' },
    },
    { scope: ['constant.numeric', 'constant.language', 'support.constant'], settings: { foreground: '#f0c38e' } },
    {
      scope: ['entity.name.tag', 'support.class.component', 'entity.name.type', 'support.type'],
      settings: { foreground: '#e8d5b5' },
    },
    { scope: ['entity.other.attribute-name'], settings: { foreground: '#b1b1b8' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#ededef' } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: '#8d8d95' } },
    { scope: ['variable.parameter'], settings: { foreground: '#ededef' } },
    { scope: ['support.type.property-name', 'meta.property-name'], settings: { foreground: '#b1b1b8' } },
  ],
};

const hl = await createHighlighter({ themes: [theme], langs: ['tsx', 'ts', 'bash', 'css', 'json'] });
const html = (code, lang) => hl.codeToHtml(code, { lang, theme: 'vanguard' });
const read = (p) => readFileSync(path.join(root, p), 'utf8').trimEnd();
const shortName = (url) =>
  url
    .split('/')
    .pop()
    .replace(/\.json$/, '');
const BASE = registry.homepage;

const out = { base: BASE, items: {}, snippets: {} };
for (const item of registry.items) {
  if (item.type === 'registry:theme') continue;
  const entry = {
    install: `npx shadcn@latest add ${BASE}/r/${item.name}.json`,
    dependencies: item.dependencies ?? [],
    registryDependencies: (item.registryDependencies ?? []).map(shortName),
    files: item.files.map((f) => ({
      path: f.target.replace(/^@(ui|lib|components)\//, (_, a) =>
        a === 'ui' ? 'components/ui/' : a === 'lib' ? 'lib/' : 'components/',
      ),
      html: html(read(f.path), f.path.endsWith('.ts') ? 'ts' : 'tsx'),
      code: read(f.path),
    })),
  };
  try {
    const demo = read(`src/demos/${item.name}.tsx`);
    entry.usage = { code: demo, html: html(demo, 'tsx') };
  } catch {}
  out.items[item.name] = entry;
}

// Snippets used on the Installation page.
const snip = {
  init: ['bash', 'npx create-next-app@latest my-app --tailwind --app\ncd my-app\nnpx shadcn@latest init'],
  theme: ['bash', `npx shadcn@latest add ${BASE}/r/vanguard-theme.json`],
  add: ['bash', `npx shadcn@latest add ${BASE}/r/button.json ${BASE}/r/dialog.json`],
  font: [
    'tsx',
    `// app/layout.tsx
import { Inter } from 'next/font/google';

// SF Pro is used automatically on Apple devices; Inter everywhere else.
const inter = Inter({ subsets: ['latin'], variable: '--font-vanguard' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}`,
  ],
  backdrop: [
    'tsx',
    `import { Backdrop } from '@/components/ui/backdrop';
import { Card } from '@/components/ui/card';

export default function Page() {
  return (
    <main className="relative isolate min-h-dvh p-8">
      {/* Glass needs light behind it. Put one Backdrop behind each page. */}
      <Backdrop lighting="split" fixed />
      <Card>…</Card>
    </main>
  );
}`,
  ],
};
for (const [k, [lang, code]] of Object.entries(snip)) out.snippets[k] = { code, html: html(code, lang) };

mkdirSync(path.join(root, 'src/generated'), { recursive: true });
writeFileSync(path.join(root, 'src/generated/code.json'), JSON.stringify(out));
console.log(`code: ${Object.keys(out.items).length} items, ${(JSON.stringify(out).length / 1024).toFixed(0)} KB`);
