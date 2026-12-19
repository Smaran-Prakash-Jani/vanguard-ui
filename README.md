# Vanguard UI

A matte-black, frosted-glass design system for startup landing pages and minimal SaaS apps:
52 accessible React components, charts and page blocks, a docs site, and three templates built only
from the kit. Every piece is shown live on the site with its props and full source. The code is all
rights reserved: it's there to see, not to copy.

**Live:** https://vanguard-os-ui.vercel.app

Formerly named Vanguard OS. That name now belongs to [Vanguard OS](https://github.com/Smaran-Prakash-Jani/vanguard-os), a Linux distribution.

## The ideas

- **Matte black.** A true black canvas with a faint grain, so large areas read as a material rather
  than a switched-off screen.
- **Glass needs light behind it.** Frosted glass over flat black is invisible, so every page puts a
  `<Backdrop>` behind it: soft light fields, like studio softboxes, for the glass to frost.
- **Glass sits only on the backdrop.** Anything inside glass uses solid fills. No glass on glass.
- **One accent, "gel".** The colour of the rim light (#a3bdff), used for focus, selection and "on"
  states only.
- **Depth is frost, not shadow.** Three glass depths blur more, dim more and catch more light on
  their top edge. Nothing casts a drop shadow.

With *Reduce transparency* on, or in browsers without `backdrop-filter`, glass becomes solid.
With *Reduce motion* on, transitions finish instantly.

## What's inside

| Group | Components |
| --- | --- |
| Surfaces | Backdrop, Glass, Card, Separator |
| Actions | Button (with IconButton), Toggle, SegmentedControl |
| Forms | Field, Input, Textarea, Select, Combobox, Checkbox, RadioGroup, Switch, Slider, OTP input |
| Display | Badge, Avatar, Kbd, Tooltip, Popover, Progress, Skeleton, Table, Stat, EmptyState, Tabs, Accordion |
| Overlays | Dialog, AlertDialog, Sheet, Menu, CommandPalette, Toast |
| Navigation | Navbar, Sidebar, Breadcrumbs, Pagination, Steps |
| Charts | Sparkline, AreaChart, BarChart |
| Blocks | Hero, FeatureGrid, PricingTable, Testimonials, FAQ, CTA, Footer, AppShell, SettingsSection |

Interactive parts are built on [Base UI](https://base-ui.com), so focus management, keyboard support
and ARIA come from a tested primitive. Charts are inline SVG with a colour-blind-safe palette, a
legend, a table view, and arrow-key reading for screen readers.

## Templates

**Nightjar** is a made-up uptime monitor. All three templates use only the kit and fake,
deterministic data. Nothing is sent anywhere.

- [Landing page](https://vanguard-os-ui.vercel.app/templates/landing): hero with a live product panel, features, escalation timeline, pricing, testimonials, FAQ
- [Sign in and onboarding](https://vanguard-os-ui.vercel.app/templates/auth): sign in, sign up, verification code, and three onboarding steps
- [SaaS app](https://vanguard-os-ui.vercel.app/templates/app): dashboard, a monitors table (search, filter, sort, select, bulk actions), incidents, settings, ⌘K

## Working on it

```bash
npm install
npm run dev        # lists the kit files, then starts Next.js on :3000
npm run build      # lists the kit files, then builds the site
```

Node 22.6 or newer is required (the registry script reads TypeScript directly).

| Path | What it is |
| --- | --- |
| `registry/vanguard/` | The kit itself, the single source of truth. The docs and templates import these files. |
| `scripts/build-registry.mjs` | Writes `registry.json`, the list of kit files the docs pages show. |
| `scripts/build-code.mjs` | Highlights every source file for the docs with Shiki. |
| `src/content/components.ts` | Names, descriptions, props and accessibility notes for each docs page. |
| `src/demos/` | The live example on each component page. |
| `src/app/templates/` | The three Nightjar templates. |

Built with Next.js 16, React 19, Tailwind CSS 4 and Base UI.

## Licence

All rights reserved. See [LICENSE](LICENSE).
