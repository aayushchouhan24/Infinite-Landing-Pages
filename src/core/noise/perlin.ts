/**
 * Perlin Noise implementation.
 *
 * Classic gradient noise with smooth interpolation.
 * Produces values in approximately [-1, 1] range.
 *
 * Properties:
 * - Smooth, continuous
 * - Band-limited
 * - Deterministic given same permutation table
 */

import type { PRNG } from '../random/types';
import { createPermutationTable, grad2D, grad3D } from './permutation';
import { quintic } from '../math/interpolation';

export interface PerlinNoise {
  noise2D(x: number, y: number): number;
  noise3D(x: number, y: number, z: number): number;
}

export function createPerlinNoise(rng: PRNG): PerlinNoise {
  const perm = createPermutationTable(rng);

  function noise2D(x: number, y: number): number {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;

    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);

    const u = quintic(xf);
    const v = quintic(yf);

    const aa = perm[perm[X]! + Y]!;
    const ab = perm[perm[X]! + Y + 1]!;
    const ba = perm[perm[X + 1]! + Y]!;
    const bb = perm[perm[X + 1]! + Y + 1]!;

    const x1 = lerp(grad2D(aa, xf, yf), grad2D(ba, xf - 1, yf), u);
    const x2 = lerp(grad2D(ab, xf, yf - 1), grad2D(bb, xf - 1, yf - 1), u);

    return lerp(x1, x2, v);
  }

  function noise3D(x: number, y: number, z: number): number {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const Z = Math.floor(z) & 255;

    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const zf = z - Math.floor(z);

    const u = quintic(xf);
    const v = quintic(yf);
    const w = quintic(zf);

    const aaa = perm[perm[perm[X]! + Y]! + Z]!;
    const aba = perm[perm[perm[X]! + Y + 1]! + Z]!;
    const aab = perm[perm[perm[X]! + Y]! + Z + 1]!;
    const abb = perm[perm[perm[X]! + Y + 1]! + Z + 1]!;
    const baa = perm[perm[perm[X + 1]! + Y]! + Z]!;
    const bba = perm[perm[perm[X + 1]! + Y + 1]! + Z]!;
    const bab = perm[perm[perm[X + 1]! + Y]! + Z + 1]!;
    const bbb = perm[perm[perm[X + 1]! + Y + 1]! + Z + 1]!;

    const x1 = lerp(
      grad3D(aaa, xf, yf, zf),
      grad3D(baa, xf - 1, yf, zf),
      u
    );
    const x2 = lerp(
      grad3D(aba, xf, yf - 1, zf),
      grad3D(bba, xf - 1, yf - 1, zf),
      u
    );
    const y1 = lerp(x1, x2, v);

    const x3 = lerp(
      grad3D(aab, xf, yf, zf - 1),
      grad3D(bab, xf - 1, yf, zf - 1),
      u
    );
    const x4 = lerp(
      grad3D(abb, xf, yf - 1, zf - 1),
      grad3D(bbb, xf - 1, yf - 1, zf - 1),
      u
    );
    const y2 = lerp(x3, x4, v);

    return lerp(y1, y2, w);
  }

  return { noise2D, noise3D };
}

function lerp(a: number, b: number, t: number): number {
  return a + t * (b - a);
}
