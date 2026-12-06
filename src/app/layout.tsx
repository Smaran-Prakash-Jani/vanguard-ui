import type { Metadata, Viewport } from 'next';
import { Inter, Martian_Mono } from 'next/font/google';
import './globals.css';

// Apple devices render SF Pro through the system font stack (see vanguard.css). Everyone else gets
// Inter, the closest open typeface. SF Pro itself can't be served from a website under Apple's licence.
const sans = Inter({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-vanguard',
  display: 'swap',
});

const mono = Martian_Mono({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-vanguard-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vanguard-os-ui.vercel.app'),
  title: { default: 'Vanguard UI', template: '%s · Vanguard UI' },
  description:
    'A matte-black, frosted-glass design system for startup landing pages and minimal SaaS. Accessible React components you install with one command.',
};

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh text-ink">{children}</body>
    </html>
  );
}
