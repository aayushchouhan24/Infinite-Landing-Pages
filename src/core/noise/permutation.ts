/**
 * Permutation table generation for noise functions.
 *
 * Creates deterministic permutation tables from a PRNG seed.
 * These tables are used by Perlin, Simplex, and other gradient noise.
 */

import type { PRNG } from '../random/types';

export function createPermutationTable(rng: PRNG, size: number = 256): Uint8Array {
  const perm = new Uint8Array(size * 2);

  for (let i = 0; i < size; i++) {
    perm[i] = i;
  }

  for (let i = size - 1; i > 0; i--) {
    const j = rng.rangeInt(0, i);
    const temp = perm[i]!;
    perm[i] = perm[j]!;
    perm[j] = temp;
  }

  for (let i = 0; i < size; i++) {
    perm[i + size] = perm[i]!;
  }

  return perm;
}

export const GRADIENTS_2D: readonly [number, number][] = [
  [1, 0], [0.9239, 0.3827], [0.7071, 0.7071], [0.3827, 0.9239],
  [0, 1], [-0.3827, 0.9239], [-0.7071, 0.7071], [-0.9239, 0.3827],
  [-1, 0], [-0.9239, -0.3827], [-0.7071, -0.7071], [-0.3827, -0.9239],
  [0, -1], [0.3827, -0.9239], [0.7071, -0.7071], [0.9239, -0.3827],
];

export const GRADIENTS_3D: readonly [number, number, number][] = [
  [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0],
  [1, 0, 1], [-1, 0, 1], [1, 0, -1], [-1, 0, -1],
  [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1],
  [1, 1, 0], [-1, 1, 0], [0, -1, 1], [0, -1, -1],
];

export function grad2D(hash: number, x: number, y: number): number {
  const g = GRADIENTS_2D[hash & 15]!;
  return g[0] * x + g[1] * y;
}

export function grad3D(hash: number, x: number, y: number, z: number): number {
  const g = GRADIENTS_3D[hash & 15]!;
  return g[0] * x + g[1] * y + g[2] * z;
}
