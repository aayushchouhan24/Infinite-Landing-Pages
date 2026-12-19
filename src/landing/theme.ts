/**
 * Landing design system
 *
 * Seed → colours, fonts, type scale, spacing and section layouts.
 * Everything comes from the blueprint plus a seeded RNG, so the same seed
 * always yields the same page.
 */

import type { ExperienceBlueprint } from '../engine/experiences/types';
import { createRng } from '../engine/experiences/generate';
import { COLOR_PALETTES } from '../engine/experiences/scene';

export type HeroLayout = 'center' | 'left' | 'giant';
export type FeatureLayout = 'grid' | 'bento' | 'rows';
export type QuoteLayout = 'cards' | 'spotlight';
export type StatLayout = 'inline' | 'band';

interface FontPair {
  display: string;
  displayWeight: number;
  body: string;
  upper?: boolean;
  /** letter-spacing for display text, in em */
  tracking: number;
  /** line-height for display text */
  leading: number;
}

const FONTS: Record<string, FontPair> = {
  fraunces: { display: 'Fraunces', displayWeight: 600, body: 'Inter', tracking: -0.035, leading: 0.98 },
  instrument: { display: 'Instrument Serif', displayWeight: 400, body: 'Inter Tight', tracking: -0.02, leading: 0.95 },
  playfair: { display: 'Playfair Display', displayWeight: 700, body: 'Manrope', tracking: -0.03, leading: 1 },
  anton: { display: 'Anton', displayWeight: 400, body: 'Inter', upper: true, tracking: 0, leading: 0.92 },
  bebas: { display: 'Bebas Neue', displayWeight: 400, body: 'DM Sans', upper: true, tracking: 0.01, leading: 0.9 },
  archivo: { display: 'Archivo', displayWeight: 800, body: 'Archivo', tracking: -0.045, leading: 0.92 },
  grotesk: { display: 'Space Grotesk', displayWeight: 600, body: 'IBM Plex Sans', tracking: -0.04, leading: 0.98 },
  jetbrains: { display: 'JetBrains Mono', displayWeight: 700, body: 'Inter', tracking: -0.05, leading: 1.02 },
  syne: { display: 'Syne', displayWeight: 800, body: 'Manrope', tracking: -0.03, leading: 0.95 },
  unbounded: { display: 'Unbounded', displayWeight: 700, body: 'DM Sans', tracking: -0.04, leading: 1 },
  intertight: { display: 'Inter Tight', displayWeight: 300, body: 'Inter', tracking: -0.05, leading: 0.98 },
  sora: { display: 'Sora', displayWeight: 600, body: 'Inter', tracking: -0.045, leading: 1 },
  dmserif: { display: 'DM Serif Display', displayWeight: 400, body: 'DM Sans', tracking: -0.02, leading: 1 },
  bricolage: { display: 'Bricolage Grotesque', displayWeight: 700, body: 'Inter', tracking: -0.045, leading: 0.95 },
};

const FONTS_BY_TYPOGRAPHY: Record<string, string[]> = {
  monumental: ['anton', 'bebas', 'archivo', 'syne'],
  editorial: ['fraunces', 'instrument', 'playfair'],
  experimental: ['syne', 'unbounded', 'bricolage'],
  technical: ['grotesk', 'jetbrains'],
  handmade: ['dmserif', 'bricolage', 'fraunces'],
  minimal: ['intertight', 'instrument', 'sora'],
  kinetic: ['unbounded', 'syne', 'archivo'],
  integrated: ['sora', 'grotesk', 'intertight'],
};

// Accents for moods whose own colours are greyscale.
const SPARE_ACCENTS = ['#ff5b2e', '#8b6cff', '#2ee6a8', '#ffcf3f', '#3d8bff', '#ff4f8b', '#b8ff3d'];

// ── tiny colour helpers ────────────────────────────────────────────────────
const hexToRgb = (h: string): [number, number, number] => {
  const n = parseInt(h.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgbToHex = (r: number, g: number, b: number) =>
  '#' + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
export const mix = (a: string, b: string, t: number) => {
  const A = hexToRgb(a), B = hexToRgb(b);
  return rgbToHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
};
const lum = (h: string) => {
  const c = hexToRgb(h).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
};
const saturation = (h: string) => {
  const [r, g, b] = hexToRgb(h);
  return (Math.max(r, g, b) - Math.min(r, g, b)) / 255;
};
const alpha = (h: string, a: number) => {
  const [r, g, b] = hexToRgb(h);
  return `rgba(${r},${g},${b},${a})`;
};
/** Pushes `c` toward `toward` until it reaches `min` contrast against `bg`. */
const ensureContrast = (c: string, bg: string, toward: string, min: number) => {
  let out = c;
  for (let t = 0.1; contrast(out, bg) < min && t <= 1; t += 0.1) out = mix(c, toward, t);
  return out;
};

export interface LandingDesign {
  isLight: boolean;
  fonts: FontPair;
  fontsHref: string;
  vars: Record<string, string>;
  hero: HeroLayout;
  features: FeatureLayout;
  quotes: QuoteLayout;
  stats: StatLayout;
  showcaseFlip: boolean;
  pricing: boolean;
  eyebrow: 'mono' | 'caps';
  numbered: boolean;
  /** GSAP ease + duration for reveals */
  ease: string;
  duration: number;
}

export function deriveDesign(bp: ExperienceBlueprint): LandingDesign {
  const rng = createRng(bp.seed + ':design');
  const pick = <T>(a: readonly T[]): T => a[Math.floor(rng() * a.length)]!;
  const { definition: def } = bp;
  const pal = COLOR_PALETTES[def.colorMood];

  // ── colour ──
  const greyMood = saturation(pal.primary) < 0.15 && saturation(pal.accent) < 0.15;
  let accent = greyMood ? pick(SPARE_ACCENTS) : pal.primary;
  let accent2 = greyMood ? pal.primary : pal.accent;
  const isLight = lum(pal.bg) > 0.4;
  // a faint tint of the accent in the background keeps dark seeds from all looking the same
  const bg = mix(pal.bg, accent, isLight ? 0.04 : 0.025 + rng() * 0.04);
  const text = isLight ? mix(pal.text, '#000000', 0.25) : pal.text;
  if (isLight) {
    accent = ensureContrast(accent, bg, '#1a1414', 3.2);
    accent2 = ensureContrast(accent2, bg, '#1a1414', 2.5);
  }
  const onAccent = contrast('#ffffff', accent) >= contrast('#0b0b0b', accent) ? '#ffffff' : '#0b0b0b';

  // ── type ──
  const fontKey = pick(FONTS_BY_TYPOGRAPHY[def.typography] ?? ['sora']);
  const fonts = FONTS[fontKey]!;
  const families = [...new Set([fonts.display, fonts.body, 'JetBrains Mono'])];
  const fontsHref =
    'https://fonts.googleapis.com/css2?' +
    families
      .map((f) => {
        const w = f === fonts.display ? [400, fonts.displayWeight] : [400, 500, 600];
        return `family=${f.replace(/ /g, '+')}:wght@${[...new Set(w)].sort((a, b) => a - b).join(';')}`;
      })
      .join('&') +
    '&display=swap';

  const ratio = def.typography === 'monumental' || def.typography === 'kinetic' ? pick([1.414, 1.5]) : pick([1.25, 1.333, 1.414]);
  const heroVw = def.typography === 'monumental' ? 10.5 : def.typography === 'minimal' ? 6 : 6.4 + rng() * 1.4;

  // ── shape & rhythm ──
  const radius: Record<string, number[]> = {
    stone: [0, 2], digital: [0, 4], paper: [2, 6], neon: [6, 10], glass: [14, 18], crystal: [8, 12],
    'liquid-metal': [16, 22], organic: [22, 28], fabric: [18, 26], vapor: [16, 24],
  };
  const r = pick(radius[def.material] ?? [12]);
  const density = 0.85 + rng() * 0.4;

  const motion: Record<string, [string, number]> = {
    mechanical: ['power4.out', 0.7], organic: ['sine.out', 1.2], elastic: ['back.out(1.7)', 0.9],
    liquid: ['expo.out', 1.3], glitch: ['steps(5)', 0.5], cinematic: ['expo.out', 1.6],
    hyper: ['power3.out', 0.45], ambient: ['power2.out', 1.4],
  };
  const [ease, duration] = motion[def.motion] ?? ['power3.out', 1];

  const vars: Record<string, string> = {
    '--bg': bg,
    '--bg-glass': alpha(bg, isLight ? 0.94 : 0.93),
    '--bg-veil': alpha(bg, 0),
    '--surface': mix(bg, text, isLight ? 0.045 : 0.04),
    '--surface-2': mix(bg, text, isLight ? 0.08 : 0.075),
    '--line': alpha(text, isLight ? 0.13 : 0.12),
    '--text': text,
    '--muted': mix(text, bg, 0.38),
    '--accent': accent,
    '--accent-2': accent2,
    '--accent-soft': alpha(accent, isLight ? 0.12 : 0.14),
    '--on-accent': onAccent,
    '--font-display': `'${fonts.display}', ${fonts.display.includes('Serif') || fontKey === 'fraunces' || fontKey === 'playfair' ? 'Georgia, serif' : 'system-ui, sans-serif'}`,
    '--font-body': `'${fonts.body}', system-ui, sans-serif`,
    '--font-mono': `'JetBrains Mono', ui-monospace, monospace`,
    '--display-weight': String(fonts.displayWeight),
    '--display-tracking': `${fonts.tracking}em`,
    '--display-leading': String(fonts.leading),
    '--display-case': fonts.upper ? 'uppercase' : 'none',
    '--fs-hero': `clamp(${(2.4 * (heroVw / 7)).toFixed(2)}rem, ${heroVw.toFixed(2)}vw, ${(heroVw * 0.95).toFixed(2)}rem)`,
    '--fs-h2': `clamp(2rem, ${(ratio * 3.2).toFixed(2)}vw, ${(ratio ** 4 * 1.05).toFixed(2)}rem)`,
    '--fs-h3': `${(ratio ** 1.5).toFixed(3)}rem`,
    '--fs-lead': `${Math.min(1.35, ratio * 0.92).toFixed(3)}rem`,
    '--radius': `${r}px`,
    '--radius-btn': r >= 16 ? '999px' : `${Math.max(0, r - 2)}px`,
    '--section-y': `clamp(${(4.5 * density).toFixed(2)}rem, ${(11 * density).toFixed(1)}vh, ${(9 * density).toFixed(2)}rem)`,
    '--maxw': `${pick([1180, 1240, 1320])}px`,
  };

  return {
    isLight,
    fonts,
    fontsHref,
    vars,
    hero: def.typography === 'monumental' ? pick(['giant', 'giant', 'left'] as const) : pick(['center', 'left', 'giant'] as const),
    features: pick(['grid', 'bento', 'rows'] as const),
    quotes: pick(['cards', 'spotlight'] as const),
    stats: pick(['inline', 'band'] as const),
    showcaseFlip: rng() > 0.5,
    pricing: rng() > 0.3,
    eyebrow: def.typography === 'technical' || rng() > 0.5 ? 'mono' : 'caps',
    numbered: rng() > 0.4,
    ease,
    duration,
  };
}
