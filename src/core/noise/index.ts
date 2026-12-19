/**
 * Noise Engine — Procedural noise generation.
 *
 * Provides various noise algorithms for backgrounds, textures, and effects.
 * All noise is deterministic given the same PRNG seed.
 */

export { createPerlinNoise, type PerlinNoise } from './perlin';
export { createSimplexNoise, type SimplexNoise } from './simplex';
export { createFBM, type FBMNoise, type FBMConfig, DEFAULT_FBM_CONFIG } from './fbm';
export { createVoronoiNoise, type VoronoiNoise, type VoronoiResult } from './voronoi';
export { createCurlNoise, type CurlNoise } from './curl';
export { createPermutationTable, grad2D, grad3D, GRADIENTS_2D, GRADIENTS_3D } from './permutation';

import type { PRNG } from '../random/types';
import { createPerlinNoise } from './perlin';
import { createSimplexNoise } from './simplex';
import { createFBM, type FBMConfig } from './fbm';

export interface NoiseGenerator {
  perlin: ReturnType<typeof createPerlinNoise>;
  simplex: ReturnType<typeof createSimplexNoise>;
  fbm: ReturnType<typeof createFBM>;
}

export function createNoiseGenerator(rng: PRNG, fbmConfig?: Partial<FBMConfig>): NoiseGenerator {
  const perlin = createPerlinNoise(rng);
  const simplex = createSimplexNoise(rng);
  const fbm = createFBM(simplex, fbmConfig);

  return { perlin, simplex, fbm };
}
