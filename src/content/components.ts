/**
 * Every installable item, in docs order. Pure data: the docs pages and the registry build both read it.
 * `props` rows: [name, type, default, what it does]. Only the props people reach for are listed;
 * Base UI parts accept the rest of the underlying primitive's props.
 */

export type Group = 'Surfaces' | 'Actions' | 'Forms' | 'Display' | 'Overlays' | 'Navigation' | 'Charts' | 'Blocks';

export interface ComponentDoc {
  slug: string;
  name: string;
  group: Group;
  description: string;
  /** Keyboard and screen reader behaviour. */
  a11y?: string[];
  props?: [string, string, string, string][];
  /** Wider preview stage for layout blocks. */
  wide?: boolean;
}

export const GROUPS: Group[] = ['Surfaces', 'Actions', 'Forms', 'Display', 'Overlays', 'Navigation', 'Charts', 'Blocks'];

export const COMPONENTS: ComponentDoc[] = [
  // Surfaces
  {
    slug: 'backdrop',
    name: 'Backdrop',
    group: 'Surfaces',
    description: 'The light glass needs. Dim softboxes behind the content, set up as key, rim or split lighting.',
    props: [
      ['lighting', "'key' | 'rim' | 'split' | 'off'", "'key'", 'Which lights are on. Changing it cross-fades the lights.'],
      ['intensity', 'number', '1', 'Multiplies every light. Keep it between 0.6 and 1.3 so text on glass keeps its contrast.'],
      [
        'fixed',
        'boolean',
        'false',
        'Pin to the viewport for page backgrounds. Otherwise it fills the nearest positioned parent.',
      ],
    ],
    a11y: ['Hidden from assistive technology. It is decoration and never carries meaning.'],
  },
  {
    slug: 'glass',
    name: 'Glass',
    group: 'Surfaces',
    description: 'Smoked, frosted glass at three depths. Only put it directly on a Backdrop; inside it, use solid surfaces.',
    props: [
      ['depth', '1 | 2 | 3', '2', 'Panels, chrome or overlays. Deeper glass blurs more and catches more edge light.'],
      ['shape', "'control' | 'panel' | 'overlay'", "'panel'", 'Corner radius from the shape scale.'],
    ],
    a11y: ['With reduced transparency on, or without backdrop-filter support, glass becomes a solid surface.'],
  },
  {
    slug: 'card',
    name: 'Card',
    group: 'Surfaces',
    description: 'A glass panel with a header, content and footer.',
    props: [
      ['depth', '1 | 2 | 3', '1', 'Glass depth.'],
      ['as', "'h1' | 'h2' | 'h3' | 'h4' | 'p'", "'h3'", 'On CardTitle: the heading level that fits the page.'],
    ],
  },
  {
    slug: 'separator',
    name: 'Separator',
    group: 'Surfaces',
    description: 'A hairline between groups of content.',
    props: [
      ['orientation', "'horizontal' | 'vertical'", "'horizontal'", 'Vertical separators take their height from the parent.'],
    ],
  },
  // Actions
  {
    slug: 'button',
    name: 'Button',
    group: 'Actions',
    description: 'Primary, secondary, ghost and danger buttons in three sizes, plus IconButton for icon-only actions.',
    props: [
      [
        'variant',
        "'primary' | 'secondary' | 'ghost' | 'danger'",
        "'secondary'",
        'One primary per view: it is the brightest thing on screen.',
      ],
      [
        'size',
        "'sm' | 'md' | 'lg' | 'icon-sm' | 'icon' | 'icon-lg'",
        "'md'",
        'Large buttons are 44px tall, a comfortable touch target.',
      ],
      ['render', 'ReactElement', '-', 'Render as another element, e.g. <a href> (also set nativeButton={false}).'],
      ['disabled', 'boolean', 'false', 'Pair with focusableWhenDisabled to keep it in the tab order and explain why.'],
    ],
    a11y: ['Enter and Space activate it.', 'IconButton requires aria-label, because it has no visible text.'],
  },
  {
    slug: 'toggle',
    name: 'Toggle',
    group: 'Actions',
    description: 'A button that stays pressed, like bold in a text editor.',
    props: [
      ['pressed / defaultPressed', 'boolean', '-', 'Controlled or initial state.'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Height and padding.'],
    ],
    a11y: ['Announced as a toggle button with its pressed state (aria-pressed).'],
  },
  {
    slug: 'segmented-control',
    name: 'Segmented control',
    group: 'Actions',
    description: 'Pick one of a few options that change a view, like a time range. Exactly one is always selected.',
    props: [
      ['value / defaultValue', 'string', '-', 'The selected option.'],
      ['onValueChange', '(value: string) => void', '-', 'Called with the new option. Pressing the selected one does nothing.'],
      ['aria-label', 'string', 'required', 'Names the group, e.g. "Time range".'],
    ],
    a11y: ['Each option is a toggle button; Tab reaches each one.'],
  },
  // Forms
  {
    slug: 'field',
    name: 'Field',
    group: 'Forms',
    description: 'Groups a label, a control, a description and an error message, and connects them for screen readers.',
    props: [
      ['validate', '(value) => string | null', '-', 'Return an error message to show, or nothing when valid.'],
      [
        'validationMode',
        "'onSubmit' | 'onBlur' | 'onChange'",
        "'onSubmit'",
        'When to check. After a failed submit it re-checks on change.',
      ],
      ['invalid', 'boolean', '-', 'Mark invalid from outside, e.g. after a server error.'],
    ],
    a11y: ['The label, description and error are wired to the control with ids, so they are read with it.'],
  },
  {
    slug: 'input',
    name: 'Input',
    group: 'Forms',
    description: 'A single-line text input, set in a matte well. Inside a Field it picks up the label and validation state.',
    props: [['...input props', 'ComponentProps<"input">', '-', 'Everything a native input accepts.']],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    group: 'Forms',
    description: 'A multi-line text input that the person can resize.',
    props: [['rows', 'number', '4', 'Initial height in lines.']],
  },
  {
    slug: 'select',
    name: 'Select',
    group: 'Forms',
    description: 'Pick one value from a list. The chosen item lines up over the trigger, like a native menu.',
    props: [
      ['items', '{ label, value }[]', '-', 'Lets the trigger show the label of the chosen value.'],
      ['value / defaultValue', 'string', '-', 'The selected value.'],
      ['alignItemWithTrigger', 'boolean', 'true', 'On SelectContent. Off makes it drop below like a menu.'],
    ],
    a11y: ['Arrow keys move, typing jumps to a match, Enter selects, Escape closes.'],
  },
  {
    slug: 'combobox',
    name: 'Combobox',
    group: 'Forms',
    description: 'A text input that filters a long list as you type.',
    props: [
      ['items', 'T[]', '-', 'Everything that can be picked. ComboboxList renders the filtered ones.'],
      ['itemToStringLabel', '(item: T) => string', '-', 'How an item reads in the input.'],
      ['emptyMessage', 'string', "'No matches.'", 'On ComboboxContent: shown when nothing matches.'],
    ],
    a11y: ['Arrow keys move through matches, Enter picks, Escape closes and keeps what was typed.'],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    group: 'Forms',
    description: 'On or off, or partly on for a group. Checked boxes fill with gel.',
    props: [
      ['checked / defaultChecked', 'boolean', '-', 'State.'],
      ['indeterminate', 'boolean', 'false', 'Shows a dash: some, not all, of a group is selected.'],
    ],
    a11y: ['Space toggles it. Wrap it in a <label> so clicking the text works too.'],
  },
  {
    slug: 'radio-group',
    name: 'Radio group',
    group: 'Forms',
    description: 'Pick exactly one of a short list of options that all stay visible.',
    props: [['value / defaultValue', 'string', '-', 'The chosen option.']],
    a11y: ['Tab reaches the group, arrow keys move between options and select them.'],
  },
  {
    slug: 'switch',
    name: 'Switch',
    group: 'Forms',
    description: 'A setting that takes effect immediately, like turning alerts on.',
    props: [['checked / defaultChecked', 'boolean', '-', 'State.']],
    a11y: ['Space toggles it. Wrap it in a <label> with its text.'],
  },
  {
    slug: 'slider',
    name: 'Slider',
    group: 'Forms',
    description: 'Choose a number from a range by dragging. Pass two values for a range.',
    props: [
      ['value / defaultValue', 'number | number[]', '-', 'An array gives two thumbs.'],
      ['min / max / step', 'number', '0 / 100 / 1', 'The range.'],
    ],
    a11y: ['Arrow keys step, Page Up and Page Down jump, Home and End go to the ends.'],
  },
  {
    slug: 'otp-input',
    name: 'OTP input',
    group: 'Forms',
    description: 'A one-time code, one box per character. Pasting fills every box.',
    props: [
      ['length', 'number', '6', 'Number of characters.'],
      ['groupAfter', 'number', '-', 'Adds a gap after this many characters, e.g. 3 for "123 456".'],
      ['onValueComplete', '(value: string) => void', '-', 'Called when every box is filled.'],
    ],
    a11y: ['Typing moves to the next box, Backspace moves back. Label it with a <label htmlFor> on the first box.'],
  },
  // Display
  {
    slug: 'badge',
    name: 'Badge',
    group: 'Display',
    description: 'A short status or label. Status tones always come with a word.',
    props: [
      ['tone', "'neutral' | 'gel' | 'good' | 'warn' | 'bad'", "'neutral'", 'Status tones are reserved for state.'],
      ['dot', 'boolean', 'false', 'A small dot before the text, for live status.'],
    ],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    group: 'Display',
    description: 'A photo of a person, with their initials while it loads or if it fails.',
    props: [
      ['name', 'string', 'required', 'Alt text and the source of the initials.'],
      ['src', 'string', '-', 'Photo URL.'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '24, 32 or 44 px.'],
    ],
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    group: 'Display',
    description: 'A key on the keyboard, for shortcuts and instructions.',
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    group: 'Display',
    description: 'A short label on hover or focus. Solid, not glass: it is small and brief.',
    props: [
      ['delay', 'number', '400', 'On TooltipProvider: ms before the first tooltip opens.'],
      ['side', "'top' | 'right' | 'bottom' | 'left'", "'top'", 'On TooltipContent.'],
    ],
    a11y: ['Opens on keyboard focus as well as hover. Never put the only copy of something important in a tooltip.'],
  },
  {
    slug: 'popover',
    name: 'Popover',
    group: 'Display',
    description: 'A floating glass panel anchored to a button, for small forms and details.',
    props: [
      ['side / align', 'string', "'bottom' / 'center'", 'On PopoverContent.'],
      ['modal', 'boolean', 'false', 'On Popover. Traps focus and blocks the page behind.'],
    ],
    a11y: ['Focus moves into the popover when it opens and back to the trigger when it closes. Escape closes it.'],
  },
  {
    slug: 'progress',
    name: 'Progress',
    group: 'Display',
    description: 'How far along a task is. Pass null while the total is unknown.',
    props: [
      ['value', 'number | null', '-', 'Out of max (100). null shows a moving bar.'],
      ['label', 'string', '-', 'Visible label. Without one, pass aria-label.'],
    ],
    a11y: ['Announced as a progress bar with its value.'],
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    group: 'Display',
    description: 'A placeholder the size of what is loading, so nothing jumps when it arrives.',
  },
  {
    slug: 'table',
    name: 'Table',
    group: 'Display',
    description: 'Rows of data. Numbers sit in readout cells, right-aligned, so their digits line up.',
    a11y: [
      'Use <th scope="col"> for headers and a caption (visible or sr-only) to name the table.',
      'If the table can scroll sideways, pass scrollLabel: the scroll area becomes a named region that keyboard users can focus and scroll with the arrow keys.',
    ],
    props: [
      [
        'scrollLabel',
        'string',
        '—',
        'Names the scroll area and makes it focusable. Use it when the table can be wider than its container.',
      ],
    ],
  },
  {
    slug: 'stat',
    name: 'Stat',
    group: 'Display',
    description: 'A headline number with its label and change. The change always has an arrow and words.',
    props: [
      ['label', 'string', 'required', 'What the number is.'],
      ['value', 'ReactNode', 'required', 'The number, already formatted.'],
      [
        'delta',
        '{ value, direction, good, label? }',
        '-',
        'good sets the colour, direction the arrow. A drop in errors is down and good.',
      ],
    ],
  },
  {
    slug: 'empty-state',
    name: 'Empty state',
    group: 'Display',
    description: 'What to show when there is nothing yet, and the action that fixes it.',
    props: [
      ['title', 'string', 'required', 'What is empty, plainly.'],
      ['action', 'ReactNode', '-', 'The next step. An empty screen is an invitation to act.'],
    ],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    group: 'Display',
    description: 'Switch between views of the same thing. The indicator slides to the active tab.',
    props: [['value / defaultValue', 'any', '0', 'The active tab.']],
    a11y: ['Arrow keys move between tabs, Enter or Space activates the focused one.'],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    group: 'Display',
    description: 'Sections that expand in place, for answers and details people may skip.',
    props: [['multiple', 'boolean', 'false', 'Let more than one section stay open.']],
    a11y: ['Each header is a button; Enter or Space opens it.'],
  },
  // Overlays
  {
    slug: 'dialog',
    name: 'Dialog',
    group: 'Overlays',
    description: 'A focused task on deep glass that frosts over as it opens.',
    props: [
      ['open / onOpenChange', 'boolean / fn', '-', 'Control it from outside, e.g. after a form saves.'],
      ['showClose', 'boolean', 'true', 'On DialogContent. Turn off only if there is a Cancel button.'],
    ],
    a11y: ['Focus is trapped inside and returns to the trigger on close. Escape closes it.'],
  },
  {
    slug: 'alert-dialog',
    name: 'Alert dialog',
    group: 'Overlays',
    description: 'Asks for a decision before something irreversible. Clicking outside does not close it.',
    a11y: ['Announced as an alert dialog. Name the action on the button: "Delete monitor", not "OK".'],
  },
  {
    slug: 'sheet',
    name: 'Sheet',
    group: 'Overlays',
    description: 'A panel that slides in from an edge: details, filters, mobile navigation. Swipe it away on touch.',
    props: [['side', "'right' | 'left' | 'bottom'", "'right'", 'Set it on both Sheet and SheetContent.']],
    a11y: ['Behaves like a dialog: focus trapped, Escape closes, focus returns to the trigger.'],
  },
  {
    slug: 'menu',
    name: 'Menu',
    group: 'Overlays',
    description: 'A list of actions behind a button, with checkable items, groups and shortcuts.',
    props: [['variant', "'default' | 'danger'", "'default'", 'On MenuItem. Danger items are red and still name the action.']],
    a11y: ['Arrow keys move, typing jumps to an item, Enter runs it, Escape closes.'],
  },
  {
    slug: 'command-palette',
    name: 'Command palette',
    group: 'Overlays',
    description: 'Search everything and run it. Opens with ⌘K on macOS and Ctrl+K elsewhere.',
    props: [
      [
        'groups',
        '{ label, items: Command[] }[]',
        'required',
        'Each command has a label, optional keywords, hint and icon, and onSelect.',
      ],
      ['open / onOpenChange', 'boolean / fn', 'required', 'Controlled; the shortcut calls onOpenChange.'],
    ],
    a11y: ['The first match is always highlighted, so Enter runs it straight away. Arrow keys move.'],
  },
  {
    slug: 'toast',
    name: 'Toast',
    group: 'Overlays',
    description: 'A brief confirmation that something happened. They stack, and swipe or time out.',
    props: [
      ['timeout', 'number', '5000', 'On ToastProvider: ms before a toast leaves. Hovering pauses it.'],
      ['add({ title, description, type })', 'useToast()', '-', "type: 'success' | 'error' adds an icon."],
    ],
    a11y: ['Toasts are announced politely by screen readers. F6 moves focus to them.'],
  },
  // Navigation
  {
    slug: 'navbar',
    name: 'Navbar',
    group: 'Navigation',
    description: 'A floating glass bar for marketing pages that sticks to the top.',
    wide: true,
    props: [['active', 'boolean', 'false', 'On NavbarLink: marks the current page (aria-current).']],
  },
  {
    slug: 'sidebar',
    name: 'Sidebar',
    group: 'Navigation',
    description: 'App navigation in a column of glass. The current page gets a gel mark.',
    props: [
      ['label', 'string', '-', 'On SidebarSection: a heading that also names the landmark.'],
      ['active', 'boolean', 'false', 'On SidebarItem: the current page.'],
      ['render', 'ReactElement', '-', 'On SidebarItem: e.g. <Link href> for client-side navigation.'],
    ],
  },
  {
    slug: 'breadcrumbs',
    name: 'Breadcrumbs',
    group: 'Navigation',
    description: 'Where this page sits. The last crumb is the current page and is not a link.',
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    group: 'Navigation',
    description: 'Move through pages of results. pageRange() picks which numbers to show.',
    props: [['active', 'boolean', 'false', 'On PaginationLink: the current page.']],
  },
  {
    slug: 'steps',
    name: 'Steps',
    group: 'Navigation',
    description: 'Progress through a fixed sequence like onboarding. Numbered, because the order matters.',
    props: [['state', "'complete' | 'current' | 'upcoming'", 'required', 'On Step.']],
    a11y: ['The current step carries aria-current="step"; each step reads its number and state.'],
  },
  // Charts
  {
    slug: 'sparkline',
    name: 'Sparkline',
    group: 'Charts',
    description: 'A trend in a few pixels, for stat tiles. The number beside it is the reading.',
    props: [
      ['data', 'number[]', 'required', 'Values in order.'],
      ['label', 'string', 'required', 'Describe the trend in words for screen readers.'],
    ],
  },
  {
    slug: 'area-chart',
    name: 'Area chart',
    group: 'Charts',
    description: 'Values over time, up to three series in a colour-blind-safe set, with a table view.',
    props: [
      ['data', '{ x: string, [key]: number }[]', 'required', 'One row per point.'],
      ['series', '{ key, name }[]', 'required', 'Up to three. One series is filled; more are lines with a legend.'],
      ['title', 'string', 'required', 'Names the chart for screen readers and the table.'],
      ['formatValue', '(v: number) => string', '-', 'Tooltip and table formatting.'],
    ],
    a11y: ['Focus the plot and use the arrow keys to read each point aloud. The Table view lists every value.'],
  },
  {
    slug: 'bar-chart',
    name: 'Bar chart',
    group: 'Charts',
    description: 'Columns from one baseline, at most 24px wide, with hover and keyboard readouts and a table view.',
    props: [
      ['data', '{ label, value }[]', 'required', 'One bar each.'],
      ['valueName', 'string', "'Value'", 'What a value counts, for the tooltip and table.'],
    ],
    a11y: ['Focus the plot and use the arrow keys to read each bar. The Table view lists every value.'],
  },
  // Blocks
  {
    slug: 'hero',
    name: 'Hero',
    group: 'Blocks',
    wide: true,
    description: 'The opening of a landing page: words on the left, a live product panel on the right.',
  },
  {
    slug: 'feature-grid',
    name: 'Feature grid',
    group: 'Blocks',
    wide: true,
    description: 'What the product does, as short claims separated by rules rather than boxed in cards.',
  },
  {
    slug: 'pricing-table',
    name: 'Pricing table',
    group: 'Blocks',
    wide: true,
    description: 'Plans side by side with a monthly/yearly switch. The plan most people need gets deeper glass.',
  },
  {
    slug: 'testimonials',
    name: 'Testimonials',
    group: 'Blocks',
    wide: true,
    description: 'One quote large and the rest beside it. No star ratings.',
  },
  {
    slug: 'faq',
    name: 'FAQ',
    group: 'Blocks',
    wide: true,
    description: 'Questions people ask before buying, answered plainly in an accordion.',
  },
  { slug: 'cta', name: 'Call to action', group: 'Blocks', wide: true, description: 'The closing ask, on its own lit stage.' },
  { slug: 'footer', name: 'Footer', group: 'Blocks', wide: true, description: 'Brand, link columns and the small print.' },
  {
    slug: 'app-shell',
    name: 'App shell',
    group: 'Blocks',
    wide: true,
    description: 'The frame of an app: rim light, glass sidebar, content. On phones the sidebar becomes a sheet.',
  },
  {
    slug: 'settings-section',
    name: 'Settings section',
    group: 'Blocks',
    wide: true,
    description: 'One group of settings: what it is on the left, the controls on the right, a save button below.',
  },
];

export const bySlug = (slug: string) => COMPONENTS.find((c) => c.slug === slug);
