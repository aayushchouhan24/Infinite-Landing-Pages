/**
 * Random Engine — Deterministic pseudo-random number generation.
 *
 * This module provides the foundation for all randomness in the system.
 * Every random value generated anywhere must flow through these PRNGs.
 *
 * Math.random() is FORBIDDEN throughout the entire codebase.
 *
 * Available algorithms:
 * - SplitMix64: Fast seeding, good for initialization
 * - PCG32: Multiple streams, excellent quality, default choice
 * - Xoroshiro128+: Large period, fast, good for parallel work
 */

export type { PRNG, PRNGState, PRNGConfig, SeedInput } from './types';
export { SplitMix64 } from './splitmix64';
export { PCG32 } from './pcg32';
export { Xoroshiro128Plus } from './xoroshiro128plus';
export { hashString, hashNumber, hashBytes, combineHashes, deriveHash } from './hash';

import type { PRNG, SeedInput } from './types';
import { PCG32 } from './pcg32';
import { SplitMix64 } from './splitmix64';
import { Xoroshiro128Plus } from './xoroshiro128plus';
import { hashString, hashNumber, hashBytes } from './hash';

/**
 * Convert any seed input to a 64-bit BigInt.
 * Provides consistent seeding from strings, numbers, or raw bytes.
 */
export function seedToUint64(seed: SeedInput): bigint {
  if (typeof seed === 'bigint') {
    return seed & 0xFFFFFFFFFFFFFFFFn;
  }
  if (typeof seed === 'number') {
    return hashNumber(seed);
  }
  if (typeof seed === 'string') {
    return hashString(seed);
  }
  if (seed instanceof Uint8Array) {
    return hashBytes(seed);
  }
  throw new Error(`Invalid seed type: ${typeof seed}`);
}

/**
 * Create a new PRNG from any seed input.
 * Default algorithm is PCG32 for its excellent balance of speed and quality.
 */
export function createPRNG(
  seed: SeedInput,
  algorithm: 'splitmix64' | 'pcg32' | 'xoroshiro128plus' = 'pcg32'
): PRNG {
  const seedValue = seedToUint64(seed);

  switch (algorithm) {
    case 'splitmix64':
      return new SplitMix64(seedValue);
    case 'pcg32':
      return new PCG32(seedValue);
    case 'xoroshiro128plus':
      return new Xoroshiro128Plus(seedValue);
    default:
      throw new Error(`Unknown algorithm: ${algorithm}`);
  }
}

/**
 * Create a named sub-generator from a parent PRNG.
 * The name ensures reproducible independent streams.
 */
export function createSubPRNG(parent: PRNG, name: string): PRNG {
  const baseSeed = parent.nextUint64();
  const derivedSeed = hashString(name) ^ baseSeed;
  return new PCG32(derivedSeed);
}
