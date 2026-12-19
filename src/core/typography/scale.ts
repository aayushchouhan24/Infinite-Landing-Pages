/**
 * Typographic scale generation.
 *
 * Creates harmonious type scales using mathematical ratios.
 * Based on modular scale principles.
 */

import { ModularScales, modularScale } from '../math/constants';

export interface TypeScale {
  readonly xs: number;
  readonly sm: number;
  readonly base: number;
  readonly lg: number;
  readonly xl: number;
  readonly '2xl': number;
  readonly '3xl': number;
  readonly '4xl': number;
  readonly '5xl': number;
  readonly '6xl': number;
  readonly '7xl': number;
  readonly '8xl': number;
  readonly '9xl': number;
}

export interface TypeScaleConfig {
  readonly baseSize: number;
  readonly ratio: number;
}

export function generateTypeScale(config: TypeScaleConfig): TypeScale {
  const { baseSize, ratio } = config;

  return {
    xs: modularScale(-2, baseSize, ratio),
    sm: modularScale(-1, baseSize, ratio),
    base: baseSize,
    lg: modularScale(1, baseSize, ratio),
    xl: modularScale(2, baseSize, ratio),
    '2xl': modularScale(3, baseSize, ratio),
    '3xl': modularScale(4, baseSize, ratio),
    '4xl': modularScale(5, baseSize, ratio),
    '5xl': modularScale(6, baseSize, ratio),
    '6xl': modularScale(7, baseSize, ratio),
    '7xl': modularScale(8, baseSize, ratio),
    '8xl': modularScale(9, baseSize, ratio),
    '9xl': modularScale(10, baseSize, ratio),
  };
}

export function scaleToCSS(scale: TypeScale): string {
  const lines: string[] = [':root {'];

  for (const [key, value] of Object.entries(scale)) {
    lines.push(`  --font-size-${key}: ${value.toFixed(3)}px;`);
  }

  lines.push('}');
  return lines.join('\n');
}

export const SCALE_RATIOS = ModularScales;
