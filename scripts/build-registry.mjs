// Builds registry.json from the component files, then runs `shadcn build` into public/r.
// Dependencies are read from each file's imports, and the theme item is generated from
// vanguard.css, so the registry can't drift from the code the docs render.
//   node --experimental-strip-types scripts/build-registry.mjs
//   REGISTRY_URL=http://localhost:3100 node … (to test installs locally)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import postcss from 'postcss';
import { COMPONENTS } from '../src/content/components.ts';

const root = path.resolve(import.meta.dirname, '..');
const BASE = (process.env.REGISTRY_URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://vanguard-os-ui.vercel.app').replace(
  /\/$/,
  '',
);
const url = (name) => `${BASE}/r/${name}.json`;
const rel = (p) => path.relative(root, p);

const NPM = {
  '@base-ui/react': '@base-ui/react@^1.9.0',
  'lucide-react': 'lucide-react',
  'class-variance-authority': 'class-variance-authority',
};

function imports(file) {
  const src = readFileSync(file, 'utf8');
  const deps = new Set();
  const reg = new Set();
  for (const [, spec] of src.matchAll(/from '([^']+)'/g)) {
    const pkg = Object.keys(NPM).find((p) => spec === p || spec.startsWith(`${p}/`));
    if (pkg) deps.add(NPM[pkg]);
    else if (spec.startsWith('@/components/ui/')) reg.add(spec.slice('@/components/ui/'.length));
    else if (spec === '@/components/charts/chart-frame' || spec === '@/lib/chart') reg.add('chart-core');
    else if (spec.startsWith('@/components/charts/')) reg.add(spec.slice('@/components/charts/'.length));
    else if (spec === '@/lib/utils') reg.add('utils');
    else if (spec === '@/lib/surfaces') reg.add('surfaces');
    else if (spec.startsWith('@/')) throw new Error(`${rel(file)}: unknown import ${spec}`);
  }
  return { deps, reg };
}

function item({ name, title, description, type, files }) {
  const deps = new Set();
  const reg = new Set();
  for (const f of files) {
    const r = imports(path.join(root, f.path));
    r.deps.forEach((d) => deps.add(d));
    r.reg.forEach((d) => reg.add(d));
  }
  reg.delete(name);
  if (name !== 'utils' && name !== 'vanguard-theme') reg.add('vanguard-theme');
  return {
    name,
    type,
    title,
    description,
    dependencies: [...deps].sort(),
    registryDependencies: [...reg].sort().map(url),
    files,
  };
}

// --- theme: vanguard.css -> cssVars + css --------------------------------------------------
function toObject(node) {
  const out = {};
  node.each((child) => {
    if (child.type === 'decl') out[child.prop] = child.value + (child.important ? ' !important' : '');
    else if (child.type === 'rule') out[child.selector] = toObject(child);
    else if (child.type === 'atrule') out[`@${child.name} ${child.params}`.trim()] = toObject(child);
  });
  return out;
}

function themeItem() {
  const css = postcss.parse(readFileSync(path.join(root, 'registry/vanguard/styles/vanguard.css'), 'utf8'));
  const light = {};
  const theme = {};
  const rules = {};
  css.each((node) => {
    if (node.type === 'rule' && node.selector === ':root') {
      node.walkDecls((d) => {
        if (d.parent === node) light[d.prop.replace(/^--/, '')] = d.value;
      });
      node.walkDecls((d) => {
        if (d.parent === node && d.prop === 'color-scheme') delete light['color-scheme'];
      });
    } else if (node.type === 'atrule' && node.name === 'theme') {
      node.walkDecls((d) => {
        theme[d.prop.replace(/^--/, '')] = d.value;
      });
    } else if (node.type === 'atrule') {
      rules[`@${node.name} ${node.params}`.trim()] = toObject(node);
    } else if (node.type === 'rule') {
      rules[node.selector] = toObject(node);
    }
  });
  rules['@layer base'] = { ':root': { 'color-scheme': 'dark' }, ...(rules['@layer base'] ?? {}) };
  return {
    name: 'vanguard-theme',
    type: 'registry:theme',
    title: 'Vanguard theme',
    description:
      'Tokens, glass, grain and focus styles. Install this first. For type, load Inter (or any font) as the CSS variable --font-vanguard; Apple devices use SF Pro automatically.',
    dependencies: [],
    registryDependencies: [],
    cssVars: { theme, light },
    css: rules,
  };
}

// --- items ---------------------------------------------------------------------------------
const items = [
  themeItem(),
  item({
    name: 'utils',
    type: 'registry:lib',
    title: 'Utilities',
    description: 'cn() with Vanguard-aware class merging, and cnState() for Base UI class functions.',
    files: [{ path: 'registry/vanguard/lib/utils.ts', type: 'registry:lib', target: '@lib/utils.ts' }],
  }),
  item({
    name: 'surfaces',
    type: 'registry:lib',
    title: 'Popup surfaces',
    description: 'Shared classes for menus, selects, comboboxes and popovers.',
    files: [{ path: 'registry/vanguard/lib/surfaces.ts', type: 'registry:lib', target: '@lib/surfaces.ts' }],
  }),
  item({
    name: 'chart-core',
    type: 'registry:component',
    title: 'Chart core',
    description: 'Chart colours, tick maths, the legend and the chart/table switch shared by every chart.',
    files: [
      { path: 'registry/vanguard/lib/chart.ts', type: 'registry:lib', target: '@lib/chart.ts' },
      {
        path: 'registry/vanguard/charts/chart-frame.tsx',
        type: 'registry:component',
        target: '@components/charts/chart-frame.tsx',
      },
    ],
  }),
];

const KIND = {
  ui: { type: 'registry:ui', target: (n) => `@ui/${n}.tsx` },
  charts: { type: 'registry:component', target: (n) => `@components/charts/${n}.tsx` },
  blocks: { type: 'registry:block', target: (n) => `@components/blocks/${n}.tsx` },
};

for (const c of COMPONENTS) {
  const dir = Object.keys(KIND).find((d) => existsSync(path.join(root, `registry/vanguard/${d}/${c.slug}.tsx`)));
  if (!dir) throw new Error(`No file for ${c.slug}`);
  const k = KIND[dir];
  items.push(
    item({
      name: c.slug,
      type: k.type,
      title: c.name,
      description: c.description,
      files: [{ path: `registry/vanguard/${dir}/${c.slug}.tsx`, type: k.type, target: k.target(c.slug) }],
    }),
  );
}
// Files the docs list don't cover on their own (Input is shared by Field, Select…).
for (const extra of []) items.push(extra);

items.find((i) => i.name === 'utils').dependencies = ['clsx', 'tailwind-merge'];

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'vanguard',
  homepage: BASE,
  items,
};
writeFileSync(path.join(root, 'registry.json'), JSON.stringify(registry, null, 2) + '\n');
const bin = path.join(root, 'node_modules/.bin/shadcn');
execFileSync(
  existsSync(bin) ? bin : 'npx',
  existsSync(bin)
    ? ['build', 'registry.json', '-o', 'public/r']
    : ['--yes', 'shadcn@4.24.1', 'build', 'registry.json', '-o', 'public/r'],
  {
    cwd: root,
    stdio: ['ignore', 'ignore', 'inherit'],
  },
);
console.log(`registry: ${items.length} items for ${BASE}`);
