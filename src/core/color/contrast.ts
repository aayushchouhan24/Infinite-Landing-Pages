/**
 * Color contrast and accessibility utilities.
 *
 * Ensures all generated colors meet WCAG accessibility requirements.
 */

import type { RGB, OKLCH } from './spaces';
import { oklchToRgb, clampToGamut } from './spaces';

export function relativeLuminance(rgb: RGB): number {
  const rsRGB = rgb.r;
  const gsRGB = rgb.g;
  const bsRGB = rgb.b;

  const r = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
  const g = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
  const b = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(color1: RGB, color2: RGB): number {
  const l1 = relativeLuminance(color1);
  const l2 = relativeLuminance(color2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function meetsWCAG(
  foreground: RGB,
  background: RGB,
  level: 'AA' | 'AAA' = 'AA',
  isLargeText: boolean = false
): boolean {
  const ratio = contrastRatio(foreground, background);
  const requirement = level === 'AAA'
    ? (isLargeText ? 4.5 : 7)
    : (isLargeText ? 3 : 4.5);
  return ratio >= requirement;
}

export function adjustForContrast(
  color: OKLCH,
  background: OKLCH,
  targetRatio: number = 4.5,
  preferDarker: boolean | 'auto' = 'auto'
): OKLCH {
  const bgRgb = oklchToRgb(background);
  const bgLum = relativeLuminance(bgRgb);

  const shouldDarken = preferDarker === 'auto' ? bgLum > 0.5 : preferDarker;

  let low = shouldDarken ? 0 : color.l;
  let high = shouldDarken ? color.l : 1;
  let result = color;

  for (let i = 0; i < 20; i++) {
    const mid = (low + high) / 2;
    const testColor = clampToGamut({ ...color, l: mid });
    const testRgb = oklchToRgb(testColor);
    const ratio = contrastRatio(testRgb, bgRgb);

    if (Math.abs(ratio - targetRatio) < 0.05) {
      result = testColor;
      break;
    }

    if (shouldDarken) {
      if (ratio < targetRatio) {
        high = mid;
      } else {
        low = mid;
        result = testColor;
      }
    } else {
      if (ratio < targetRatio) {
        low = mid;
      } else {
        high = mid;
        result = testColor;
      }
    }
  }

  return result;
}

export function ensureReadable(
  text: OKLCH,
  background: OKLCH,
  minRatio: number = 4.5
): OKLCH {
  const textRgb = oklchToRgb(text);
  const bgRgb = oklchToRgb(background);
  const ratio = contrastRatio(textRgb, bgRgb);

  if (ratio >= minRatio) return text;

  return adjustForContrast(text, background, minRatio);
}

export function findAccessibleColor(
  hue: number,
  background: OKLCH,
  minRatio: number = 4.5,
  preferredChroma: number = 0.15
): OKLCH {
  const bgLum = background.l;
  const shouldBeDark = bgLum > 0.5;

  const startL = shouldBeDark ? 0.3 : 0.9;
  const baseColor: OKLCH = { l: startL, c: preferredChroma, h: hue };

  return adjustForContrast(baseColor, background, minRatio, shouldBeDark);
}
