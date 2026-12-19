/**
 * Typography system generation.
 *
 * Complete typography system including scale, spacing, and hierarchy.
 */

import type { PRNG } from '../random/types';
import type { DesignDNA } from '../design/dna';
import { generateTypeScale, type TypeScale } from './scale';

export interface FontStack {
  readonly family: string;
  readonly fallback: string;
  readonly category: 'sans' | 'serif' | 'mono' | 'display';
}

export interface LineHeightScale {
  readonly none: number;
  readonly tight: number;
  readonly snug: number;
  readonly normal: number;
  readonly relaxed: number;
  readonly loose: number;
}

export interface LetterSpacingScale {
  readonly tighter: string;
  readonly tight: string;
  readonly normal: string;
  readonly wide: string;
  readonly wider: string;
  readonly widest: string;
}

export interface FontWeightScale {
  readonly thin: number;
  readonly extralight: number;
  readonly light: number;
  readonly normal: number;
  readonly medium: number;
  readonly semibold: number;
  readonly bold: number;
  readonly extrabold: number;
  readonly black: number;
}

export interface TypographySystem {
  readonly heading: FontStack;
  readonly body: FontStack;
  readonly mono: FontStack;
  readonly scale: TypeScale;
  readonly lineHeight: LineHeightScale;
  readonly letterSpacing: LetterSpacingScale;
  readonly weight: FontWeightScale;
  readonly measure: {
    readonly narrow: string;
    readonly normal: string;
    readonly wide: string;
  };
}

const SANS_FONTS: readonly FontStack[] = [
  { family: 'Inter', fallback: 'system-ui, sans-serif', category: 'sans' },
  { family: 'Plus Jakarta Sans', fallback: 'system-ui, sans-serif', category: 'sans' },
  { family: 'DM Sans', fallback: 'system-ui, sans-serif', category: 'sans' },
  { family: 'Outfit', fallback: 'system-ui, sans-serif', category: 'sans' },
  { family: 'Space Grotesk', fallback: 'system-ui, sans-serif', category: 'sans' },
  { family: 'Satoshi', fallback: 'system-ui, sans-serif', category: 'sans' },
  { family: 'General Sans', fallback: 'system-ui, sans-serif', category: 'sans' },
];

const SERIF_FONTS: readonly FontStack[] = [
  { family: 'Fraunces', fallback: 'Georgia, serif', category: 'serif' },
  { family: 'Playfair Display', fallback: 'Georgia, serif', category: 'serif' },
  { family: 'Libre Baskerville', fallback: 'Georgia, serif', category: 'serif' },
  { family: 'Source Serif 4', fallback: 'Georgia, serif', category: 'serif' },
];

const DISPLAY_FONTS: readonly FontStack[] = [
  { family: 'Cabinet Grotesk', fallback: 'system-ui, sans-serif', category: 'display' },
  { family: 'Clash Display', fallback: 'system-ui, sans-serif', category: 'display' },
  { family: 'Syne', fallback: 'system-ui, sans-serif', category: 'display' },
  { family: 'Unbounded', fallback: 'system-ui, sans-serif', category: 'display' },
];

const MONO_FONTS: readonly FontStack[] = [
  { family: 'JetBrains Mono', fallback: 'monospace', category: 'mono' },
  { family: 'Fira Code', fallback: 'monospace', category: 'mono' },
  { family: 'IBM Plex Mono', fallback: 'monospace', category: 'mono' },
];

function pick<T>(rng: PRNG, items: readonly T[]): T {
  return items[rng.rangeInt(0, items.length - 1)]!;
}

export function generateTypographySystem(dna: DesignDNA, rng: PRNG): TypographySystem {
  let headingFont: FontStack;
  let bodyFont: FontStack;

  switch (dna.personality) {
    case 'elegant':
      headingFont = pick(rng, SERIF_FONTS);
      bodyFont = pick(rng, SANS_FONTS);
      break;
    case 'bold':
    case 'dramatic':
      headingFont = pick(rng, DISPLAY_FONTS);
      bodyFont = pick(rng, SANS_FONTS);
      break;
    case 'minimal':
      headingFont = pick(rng, SANS_FONTS);
      bodyFont = headingFont;
      break;
    case 'futuristic':
      headingFont = pick(rng, [...DISPLAY_FONTS, ...SANS_FONTS]);
      bodyFont = pick(rng, SANS_FONTS);
      break;
    default:
      headingFont = pick(rng, [...SANS_FONTS, ...DISPLAY_FONTS]);
      bodyFont = pick(rng, SANS_FONTS);
  }

  const monoFont = pick(rng, MONO_FONTS);

  const scale = generateTypeScale({
    baseSize: dna.baseScale,
    ratio: dna.scaleRatio,
  });

  const baseLineHeight = dna.personality === 'minimal' ? 1.6 : 1.5;

  const lineHeight: LineHeightScale = {
    none: 1,
    tight: 1.15,
    snug: 1.3,
    normal: baseLineHeight,
    relaxed: 1.7,
    loose: 2,
  };

  const letterSpacing: LetterSpacingScale = {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  };

  const weight: FontWeightScale = {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  };

  return {
    heading: headingFont,
    body: bodyFont,
    mono: monoFont,
    scale,
    lineHeight,
    letterSpacing,
    weight,
    measure: {
      narrow: '45ch',
      normal: '65ch',
      wide: '80ch',
    },
  };
}

export function typographyToCSS(system: TypographySystem): string {
  const lines: string[] = [':root {'];

  lines.push(`  --font-heading: "${system.heading.family}", ${system.heading.fallback};`);
  lines.push(`  --font-body: "${system.body.family}", ${system.body.fallback};`);
  lines.push(`  --font-mono: "${system.mono.family}", ${system.mono.fallback};`);
  lines.push('');

  for (const [key, value] of Object.entries(system.scale)) {
    lines.push(`  --font-size-${key}: ${value.toFixed(3)}px;`);
  }
  lines.push('');

  for (const [key, value] of Object.entries(system.lineHeight)) {
    lines.push(`  --line-height-${key}: ${value};`);
  }
  lines.push('');

  for (const [key, value] of Object.entries(system.letterSpacing)) {
    lines.push(`  --letter-spacing-${key}: ${value};`);
  }
  lines.push('');

  for (const [key, value] of Object.entries(system.weight)) {
    lines.push(`  --font-weight-${key}: ${value};`);
  }
  lines.push('');

  lines.push(`  --measure-narrow: ${system.measure.narrow};`);
  lines.push(`  --measure-normal: ${system.measure.normal};`);
  lines.push(`  --measure-wide: ${system.measure.wide};`);

  lines.push('}');

  return lines.join('\n');
}

export function getFontImports(system: TypographySystem): string[] {
  const fonts = new Set<string>();

  fonts.add(system.heading.family);
  fonts.add(system.body.family);
  fonts.add(system.mono.family);

  return Array.from(fonts).map(font => {
    const encoded = font.replace(/ /g, '+');
    return `https://fonts.googleapis.com/css2?family=${encoded}:wght@300;400;500;600;700;800&display=swap`;
  });
}
