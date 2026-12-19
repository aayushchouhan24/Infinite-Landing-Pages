/**
 * Palette generation from Design DNA.
 *
 * Creates harmonious, accessible color palettes mathematically.
 */

import type { PRNG } from '../random/types';
import type { DesignDNA } from '../design/dna';
import type { OKLCH } from './spaces';
import { clampToGamut, oklchToCSS } from './spaces';
import { ensureReadable, findAccessibleColor } from './contrast';

export interface ColorPalette {
  readonly primary: ColorScale;
  readonly secondary: ColorScale;
  readonly accent: ColorScale;
  readonly neutral: ColorScale;
  readonly surface: SurfaceColors;
  readonly text: TextColors;
  readonly semantic: SemanticColors;
}

export interface ColorScale {
  readonly 50: string;
  readonly 100: string;
  readonly 200: string;
  readonly 300: string;
  readonly 400: string;
  readonly 500: string;
  readonly 600: string;
  readonly 700: string;
  readonly 800: string;
  readonly 900: string;
  readonly 950: string;
}

export interface SurfaceColors {
  readonly background: string;
  readonly foreground: string;
  readonly card: string;
  readonly cardHover: string;
  readonly overlay: string;
  readonly border: string;
  readonly borderHover: string;
}

export interface TextColors {
  readonly primary: string;
  readonly secondary: string;
  readonly tertiary: string;
  readonly muted: string;
  readonly inverse: string;
}

export interface SemanticColors {
  readonly success: string;
  readonly warning: string;
  readonly error: string;
  readonly info: string;
}

function generateScale(baseHue: number, baseSat: number, isDark: boolean): ColorScale {
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const scale: Record<number, string> = {};

  for (const step of steps) {
    const t = step / 1000;
    const l = isDark
      ? 0.95 - t * 0.85
      : 0.98 - t * 0.88;
    const c = baseSat * (0.5 + Math.sin(t * Math.PI) * 0.5) * 0.2;

    const color = clampToGamut({ l, c, h: baseHue });
    scale[step] = oklchToCSS(color);
  }

  return scale as unknown as ColorScale;
}

function generateNeutralScale(warmth: number, isDark: boolean): ColorScale {
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const scale: Record<number, string> = {};
  const hue = warmth > 0.5 ? 40 + (warmth - 0.5) * 40 : 220 + (0.5 - warmth) * 40;

  for (const step of steps) {
    const t = step / 1000;
    const l = isDark
      ? 0.95 - t * 0.9
      : 0.99 - t * 0.94;
    const c = 0.005 + warmth * 0.015;

    const color = clampToGamut({ l, c, h: hue });
    scale[step] = oklchToCSS(color);
  }

  return scale as unknown as ColorScale;
}

export function generatePalette(dna: DesignDNA, rng: PRNG): ColorPalette {
  const isDark = dna.colorMode === 'dark';
  const isVibrant = dna.colorMode === 'vibrant';
  const isMuted = dna.colorMode === 'muted';
  const isMono = dna.colorMode === 'monochrome';

  const baseSat = isMono ? 0 : isMuted ? 0.5 : isVibrant ? 1.2 : 1;

  const primaryHue = dna.baseHue;
  const secondaryHue = (primaryHue + 30 + rng.range(-10, 10)) % 360;
  const accentHue = (primaryHue + 180 + rng.range(-30, 30)) % 360;

  const primary = generateScale(primaryHue, baseSat * dna.saturationBase, isDark);
  const secondary = generateScale(secondaryHue, baseSat * dna.saturationBase * 0.8, isDark);
  const accent = generateScale(accentHue, baseSat * dna.saturationBase * 1.2, isDark);
  const neutral = generateNeutralScale(dna.warmth, isDark);

  const bgL = isDark ? 0.1 : 0.99;
  const bgC = isDark ? 0.01 : 0.005;
  const bgH = dna.baseHue;
  const bgOklch: OKLCH = clampToGamut({ l: bgL, c: bgC, h: bgH });

  const fgL = isDark ? 0.15 : 0.97;
  const fgOklch: OKLCH = clampToGamut({ l: fgL, c: bgC * 0.5, h: bgH });

  const textPrimaryL = isDark ? 0.95 : 0.15;
  const textPrimary: OKLCH = ensureReadable(
    { l: textPrimaryL, c: 0.01, h: bgH },
    bgOklch,
    7
  );

  const surface: SurfaceColors = {
    background: oklchToCSS(bgOklch),
    foreground: oklchToCSS(fgOklch),
    card: oklchToCSS(clampToGamut({ l: isDark ? 0.18 : 1, c: 0.005, h: bgH })),
    cardHover: oklchToCSS(clampToGamut({ l: isDark ? 0.22 : 0.98, c: 0.008, h: bgH })),
    overlay: oklchToCSS(clampToGamut({ l: isDark ? 0.05 : 0.1, c: 0, h: 0 }), 0.8),
    border: oklchToCSS(clampToGamut({ l: isDark ? 0.25 : 0.85, c: 0.01, h: bgH })),
    borderHover: oklchToCSS(clampToGamut({ l: isDark ? 0.35 : 0.75, c: 0.02, h: bgH })),
  };

  const text: TextColors = {
    primary: oklchToCSS(textPrimary),
    secondary: oklchToCSS(ensureReadable({ l: isDark ? 0.75 : 0.35, c: 0.01, h: bgH }, bgOklch, 4.5)),
    tertiary: oklchToCSS(ensureReadable({ l: isDark ? 0.6 : 0.45, c: 0.01, h: bgH }, bgOklch, 3)),
    muted: oklchToCSS(clampToGamut({ l: isDark ? 0.45 : 0.55, c: 0.01, h: bgH })),
    inverse: oklchToCSS(clampToGamut({ l: isDark ? 0.1 : 0.95, c: 0.01, h: bgH })),
  };

  const semantic: SemanticColors = {
    success: oklchToCSS(findAccessibleColor(145, bgOklch, 4.5)),
    warning: oklchToCSS(findAccessibleColor(45, bgOklch, 4.5)),
    error: oklchToCSS(findAccessibleColor(25, bgOklch, 4.5)),
    info: oklchToCSS(findAccessibleColor(220, bgOklch, 4.5)),
  };

  return {
    primary,
    secondary,
    accent,
    neutral,
    surface,
    text,
    semantic,
  };
}

export function paletteToCSS(palette: ColorPalette): string {
  const lines: string[] = [':root {'];

  const addScale = (name: string, scale: ColorScale) => {
    for (const [step, color] of Object.entries(scale)) {
      lines.push(`  --${name}-${step}: ${color};`);
    }
  };

  addScale('primary', palette.primary);
  addScale('secondary', palette.secondary);
  addScale('accent', palette.accent);
  addScale('neutral', palette.neutral);

  lines.push('');
  lines.push(`  --surface-background: ${palette.surface.background};`);
  lines.push(`  --surface-foreground: ${palette.surface.foreground};`);
  lines.push(`  --surface-card: ${palette.surface.card};`);
  lines.push(`  --surface-card-hover: ${palette.surface.cardHover};`);
  lines.push(`  --surface-overlay: ${palette.surface.overlay};`);
  lines.push(`  --surface-border: ${palette.surface.border};`);
  lines.push(`  --surface-border-hover: ${palette.surface.borderHover};`);

  lines.push('');
  lines.push(`  --text-primary: ${palette.text.primary};`);
  lines.push(`  --text-secondary: ${palette.text.secondary};`);
  lines.push(`  --text-tertiary: ${palette.text.tertiary};`);
  lines.push(`  --text-muted: ${palette.text.muted};`);
  lines.push(`  --text-inverse: ${palette.text.inverse};`);

  lines.push('');
  lines.push(`  --semantic-success: ${palette.semantic.success};`);
  lines.push(`  --semantic-warning: ${palette.semantic.warning};`);
  lines.push(`  --semantic-error: ${palette.semantic.error};`);
  lines.push(`  --semantic-info: ${palette.semantic.info};`);

  lines.push('}');

  return lines.join('\n');
}
