/**
 * Deterministic Seed System
 *
 * All randomness flows through this.
 * Same seed = same experience, always.
 */

import type { SeedState } from './types';

export function createSeedState(seed: string): SeedState {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }

  const rng = (): number => {
    h = Math.imul(h ^ (h >>> 15), h | 1);
    h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
  };

  const pick = <T>(array: T[]): T => {
    if (array.length === 0) throw new Error('Cannot pick from empty array');
    return array[Math.floor(rng() * array.length)]!;
  };

  const pickN = <T>(array: T[], n: number): T[] => {
    const shuffled = shuffle([...array]);
    return shuffled.slice(0, Math.min(n, array.length));
  };

  const range = (min: number, max: number): number => {
    return min + rng() * (max - min);
  };

  const rangeInt = (min: number, max: number): number => {
    return Math.floor(range(min, max + 1));
  };

  const chance = (probability: number): boolean => {
    return rng() < probability;
  };

  const gaussian = (mean: number, stdDev: number): number => {
    const u1 = rng();
    const u2 = rng();
    const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
    return z0 * stdDev + mean;
  };

  const shuffle = <T>(array: T[]): T[] => {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [result[i], result[j]] = [result[j]!, result[i]!];
    }
    return result;
  };

  const uuid = (): string => {
    const hex = (n: number): string => Math.floor(rng() * 16 ** n).toString(16).padStart(n, '0');
    return `${hex(8)}-${hex(4)}-4${hex(3)}-${hex(4)}-${hex(12)}`;
  };

  return {
    seed,
    rng,
    pick,
    pickN,
    range,
    rangeInt,
    chance,
    gaussian,
    shuffle,
    uuid,
  };
}

export function hashSeed(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  return h >>> 0;
}

export function combineSeed(base: string, ...parts: string[]): string {
  return [base, ...parts].join(':');
}
