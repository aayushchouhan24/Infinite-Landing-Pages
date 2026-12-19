/**
 * Design DNA — The genetic code of every page.
 *
 * DesignDNA contains all high-level design decisions that cascade
 * through every subsystem. It's generated from the seed and
 * determines the overall personality of the page.
 */

import type { PRNG } from '../random/types';

export type Personality =
  | 'bold'
  | 'elegant'
  | 'playful'
  | 'minimal'
  | 'dramatic'
  | 'organic'
  | 'geometric'
  | 'futuristic';

export type ColorMode = 'light' | 'dark' | 'vibrant' | 'muted' | 'monochrome';

export type MotionStyle =
  | 'subtle'
  | 'smooth'
  | 'energetic'
  | 'cinematic'
  | 'elastic'
  | 'mechanical';

export type LayoutStyle =
  | 'centered'
  | 'asymmetric'
  | 'editorial'
  | 'immersive'
  | 'split'
  | 'layered';

export type ShapeLanguage =
  | 'sharp'
  | 'rounded'
  | 'organic'
  | 'mixed'
  | 'angular'
  | 'circular';

export type DepthStyle =
  | 'flat'
  | 'subtle'
  | 'layered'
  | 'dramatic'
  | '3d';

export interface DesignDNA {
  readonly personality: Personality;
  readonly colorMode: ColorMode;
  readonly motionStyle: MotionStyle;
  readonly layoutStyle: LayoutStyle;
  readonly shapeLanguage: ShapeLanguage;
  readonly depthStyle: DepthStyle;

  readonly intensity: number;
  readonly density: number;
  readonly contrast: number;
  readonly warmth: number;
  readonly complexity: number;

  readonly baseHue: number;
  readonly hueRange: number;
  readonly saturationBase: number;
  readonly lightnessBase: number;

  readonly baseScale: number;
  readonly scaleRatio: number;
  readonly spacingMultiplier: number;
  readonly borderRadiusScale: number;

  readonly animationSpeed: number;
  readonly animationIntensity: number;
  readonly parallaxStrength: number;

  readonly interactionResponsiveness: number;
  readonly hoverIntensity: number;
}

const PERSONALITIES: readonly Personality[] = [
  'bold', 'elegant', 'playful', 'minimal', 'dramatic', 'organic', 'geometric', 'futuristic'
];

const COLOR_MODES: readonly ColorMode[] = [
  'light', 'dark', 'vibrant', 'muted', 'monochrome'
];

const MOTION_STYLES: readonly MotionStyle[] = [
  'subtle', 'smooth', 'energetic', 'cinematic', 'elastic', 'mechanical'
];

const LAYOUT_STYLES: readonly LayoutStyle[] = [
  'centered', 'asymmetric', 'editorial', 'immersive', 'split', 'layered'
];

const SHAPE_LANGUAGES: readonly ShapeLanguage[] = [
  'sharp', 'rounded', 'organic', 'mixed', 'angular', 'circular'
];

const DEPTH_STYLES: readonly DepthStyle[] = [
  'flat', 'subtle', 'layered', 'dramatic', '3d'
];

function pick<T>(rng: PRNG, items: readonly T[]): T {
  return items[rng.rangeInt(0, items.length - 1)]!;
}

function gaussian(rng: PRNG, mean: number = 0.5, stdDev: number = 0.15): number {
  const u1 = rng.next();
  const u2 = rng.next();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return Math.max(0, Math.min(1, mean + z * stdDev));
}

export function generateDesignDNA(rng: PRNG): DesignDNA {
  const personality = pick(rng, PERSONALITIES);

  const colorMode = pick(rng, COLOR_MODES);
  const motionStyle = pick(rng, MOTION_STYLES);
  const layoutStyle = pick(rng, LAYOUT_STYLES);
  const shapeLanguage = pick(rng, SHAPE_LANGUAGES);
  const depthStyle = pick(rng, DEPTH_STYLES);

  const intensity = gaussian(rng, 0.5, 0.2);
  const density = gaussian(rng, 0.5, 0.2);
  const contrast = gaussian(rng, 0.6, 0.15);
  const warmth = rng.next();
  const complexity = gaussian(rng, 0.5, 0.2);

  const baseHue = rng.range(0, 360);
  const hueRange = rng.range(30, 180);
  const saturationBase = gaussian(rng, 0.6, 0.15);
  const lightnessBase = colorMode === 'dark' ? gaussian(rng, 0.3, 0.1) : gaussian(rng, 0.7, 0.1);

  const baseScale = rng.range(14, 18);
  const scaleRatio = rng.range(1.2, 1.5);
  const spacingMultiplier = rng.range(0.8, 1.2);
  const borderRadiusScale = shapeLanguage === 'sharp' ? 0 :
    shapeLanguage === 'rounded' ? rng.range(0.5, 1) :
    shapeLanguage === 'circular' ? 1 :
    rng.range(0, 0.5);

  const animationSpeed = motionStyle === 'subtle' ? rng.range(0.3, 0.5) :
    motionStyle === 'energetic' ? rng.range(0.8, 1.2) :
    rng.range(0.5, 0.8);
  const animationIntensity = intensity;
  const parallaxStrength = depthStyle === 'flat' ? 0 :
    depthStyle === '3d' ? rng.range(0.5, 1) :
    rng.range(0.1, 0.5);

  const interactionResponsiveness = gaussian(rng, 0.6, 0.15);
  const hoverIntensity = gaussian(rng, 0.5, 0.2);

  return {
    personality,
    colorMode,
    motionStyle,
    layoutStyle,
    shapeLanguage,
    depthStyle,

    intensity,
    density,
    contrast,
    warmth,
    complexity,

    baseHue,
    hueRange,
    saturationBase,
    lightnessBase,

    baseScale,
    scaleRatio,
    spacingMultiplier,
    borderRadiusScale,

    animationSpeed,
    animationIntensity,
    parallaxStrength,

    interactionResponsiveness,
    hoverIntensity,
  };
}
