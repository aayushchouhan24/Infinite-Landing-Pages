/**
 * Mathematical constants for design calculations.
 *
 * These ratios are foundational to creating visually harmonious layouts.
 */

export const PI = Math.PI;
export const TAU = Math.PI * 2;
export const HALF_PI = Math.PI / 2;
export const QUARTER_PI = Math.PI / 4;

export const E = Math.E;
export const LN2 = Math.LN2;
export const LN10 = Math.LN10;
export const LOG2E = Math.LOG2E;
export const LOG10E = Math.LOG10E;
export const SQRT2 = Math.SQRT2;
export const SQRT1_2 = Math.SQRT1_2;

export const GOLDEN_RATIO = 1.618033988749895;
export const GOLDEN_RATIO_CONJUGATE = 0.618033988749895;
export const GOLDEN_ANGLE = 2.399963229728653;

export const SILVER_RATIO = 2.414213562373095;
export const PLASTIC_NUMBER = 1.324717957244746;
export const SUPERGOLDEN_RATIO = 1.465571231876768;

export const ROOT_2 = 1.41421356237;
export const ROOT_3 = 1.73205080757;
export const ROOT_5 = 2.2360679775;

export const DEG_TO_RAD = PI / 180;
export const RAD_TO_DEG = 180 / PI;

export function degToRad(degrees: number): number {
  return degrees * DEG_TO_RAD;
}

export function radToDeg(radians: number): number {
  return radians * RAD_TO_DEG;
}

export const ModularScales = {
  minorSecond: 1.067,
  majorSecond: 1.125,
  minorThird: 1.2,
  majorThird: 1.25,
  perfectFourth: 1.333,
  augmentedFourth: 1.414,
  perfectFifth: 1.5,
  minorSixth: 1.6,
  golden: GOLDEN_RATIO,
  majorSixth: 1.667,
  minorSeventh: 1.778,
  majorSeventh: 1.875,
  octave: 2,
} as const;

export function modularScale(
  step: number,
  base: number = 16,
  ratio: number = ModularScales.perfectFourth
): number {
  return base * Math.pow(ratio, step);
}

export function fibonacciAt(n: number): number {
  const phi = GOLDEN_RATIO;
  const psi = -GOLDEN_RATIO_CONJUGATE;
  return Math.round((Math.pow(phi, n) - Math.pow(psi, n)) / ROOT_5);
}

export function fibonacci(count: number): number[] {
  const result: number[] = [];
  for (let i = 0; i < count; i++) {
    result.push(fibonacciAt(i));
  }
  return result;
}
