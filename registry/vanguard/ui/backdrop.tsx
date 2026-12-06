import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

/**
 * The light that glass needs. Frosted glass over plain black is invisible, so every screen
 * that uses glass puts a Backdrop behind it: dim softboxes, named after studio lighting.
 *
 * key   one large softbox, top left, with a faint fill opposite
 * rim   a gel-coloured strip on the right and a thin white edge light
 * split key and rim together
 * off   no light, to show what glass looks like without it
 */
export type Lighting = 'key' | 'rim' | 'split' | 'off';

type Light = {
  left: string;
  top: string;
  width: string;
  height: string;
  rotate: string;
  color: string;
  blur: string;
};

const LIGHTS = {
  key: { left: '7%', top: '-12%', width: '44%', height: '56%', rotate: '-6deg', color: '#ffffff', blur: '3.2cqmin' },
  fill: { left: '58%', top: '66%', width: '50%', height: '42%', rotate: '5deg', color: '#d6d8e0', blur: '12cqmin' },
  rim: { left: '82%', top: '-10%', width: '5.5%', height: '96%', rotate: '9deg', color: 'var(--vg-gel)', blur: '1.4cqmin' },
  edge: { left: '-2%', top: '24%', width: '3%', height: '76%', rotate: '-5deg', color: '#ffffff', blur: '1.2cqmin' },
} satisfies Record<string, Light>;

const SETUPS: Record<Lighting, Record<keyof typeof LIGHTS, number>> = {
  key: { key: 0.3, fill: 0.1, rim: 0, edge: 0 },
  rim: { key: 0, fill: 0.07, rim: 0.5, edge: 0.28 },
  split: { key: 0.27, fill: 0.07, rim: 0.42, edge: 0 },
  off: { key: 0, fill: 0, rim: 0, edge: 0 },
};

export interface BackdropProps {
  lighting?: Lighting;
  /** Multiplies every light. 1 is the tuned default; keep it between 0.6 and 1.3. */
  intensity?: number;
  /** Pin to the viewport, for page-level backdrops. Otherwise it fills the nearest positioned parent. */
  fixed?: boolean;
  className?: string;
}

export function Backdrop({ lighting = 'key', intensity = 1, fixed = false, className }: BackdropProps) {
  const levels = SETUPS[lighting];
  return (
    <div
      aria-hidden
      data-lighting={lighting}
      className={cn(
        'pointer-events-none inset-0 -z-10 overflow-hidden [container-type:size]',
        fixed ? 'fixed' : 'absolute',
        className,
      )}
    >
      {(Object.keys(LIGHTS) as (keyof typeof LIGHTS)[]).map((name) => {
        const l = LIGHTS[name];
        const style: CSSProperties = {
          left: l.left,
          top: l.top,
          width: l.width,
          height: l.height,
          rotate: l.rotate,
          // brighter in the middle, like a softbox diffuser
          background: `radial-gradient(farthest-corner at 50% 42%, ${l.color}, color-mix(in srgb, ${l.color} 58%, transparent))`,
          filter: `blur(${l.blur})`,
          opacity: Math.min(1, levels[name] * intensity),
        };
        return (
          <span key={name} className="absolute rounded-[3cqmin] transition-opacity duration-700 ease-vg-in-out" style={style} />
        );
      })}
    </div>
  );
}
