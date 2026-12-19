/**
 * Voronoi / Worley Noise.
 *
 * Cell-based noise that creates organic patterns.
 * Produces distance to nearest feature points.
 */

import type { PRNG } from '../random/types';
import { createSubPRNG } from '../random';

export interface VoronoiResult {
  f1: number;
  f2: number;
  cellX: number;
  cellY: number;
  id: number;
}

export interface VoronoiNoise {
  noise2D(x: number, y: number): VoronoiResult;
  f1(x: number, y: number): number;
  f2(x: number, y: number): number;
  f2MinusF1(x: number, y: number): number;
  cellular(x: number, y: number): number;
}

export function createVoronoiNoise(rng: PRNG, jitter: number = 1.0): VoronoiNoise {
  const cellRng = createSubPRNG(rng, 'voronoi-cells');

  function hash2D(ix: number, iy: number): { x: number; y: number; id: number } {
    const n = ix + iy * 157;
    const hash = ((n * 1234567) ^ (n * 7654321)) >>> 0;

    const localRng = cellRng.clone();
    for (let i = 0; i < (hash % 100); i++) {
      localRng.next();
    }

    return {
      x: localRng.next(),
      y: localRng.next(),
      id: hash,
    };
  }

  function noise2D(x: number, y: number): VoronoiResult {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;

    let f1 = Infinity;
    let f2 = Infinity;
    let cellX = 0;
    let cellY = 0;
    let id = 0;

    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const cell = hash2D(ix + dx, iy + dy);
        const px = dx + cell.x * jitter - fx;
        const py = dy + cell.y * jitter - fy;
        const d = px * px + py * py;

        if (d < f1) {
          f2 = f1;
          f1 = d;
          cellX = ix + dx;
          cellY = iy + dy;
          id = cell.id;
        } else if (d < f2) {
          f2 = d;
        }
      }
    }

    return {
      f1: Math.sqrt(f1),
      f2: Math.sqrt(f2),
      cellX,
      cellY,
      id,
    };
  }

  function f1(x: number, y: number): number {
    return noise2D(x, y).f1;
  }

  function f2(x: number, y: number): number {
    return noise2D(x, y).f2;
  }

  function f2MinusF1(x: number, y: number): number {
    const result = noise2D(x, y);
    return result.f2 - result.f1;
  }

  function cellular(x: number, y: number): number {
    return noise2D(x, y).id / 0xFFFFFFFF;
  }

  return { noise2D, f1, f2, f2MinusF1, cellular };
}
