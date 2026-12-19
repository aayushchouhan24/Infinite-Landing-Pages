/**
 * Seed Engine — The heart of determinism.
 *
 * Every page generation starts with a seed.
 * The seed determines everything: colors, layout, typography, motion, etc.
 * Given the same seed + viewport + engine version = identical page.
 */

import type { PRNG, SeedInput } from '../random/types';
import { createPRNG, seedToUint64, hashString, combineHashes } from '../random';

export interface PageSeed {
  readonly raw: SeedInput;
  readonly hash: bigint;
  readonly version: string;
  readonly timestamp: number;
}

export interface SeedContext {
  readonly seed: PageSeed;
  readonly viewport: ViewportConfig;
  readonly version: string;
}

export interface ViewportConfig {
  readonly width: number;
  readonly height: number;
  readonly pixelRatio: number;
}

const ENGINE_VERSION = '0.1.0';

export function createPageSeed(input: SeedInput): PageSeed {
  return {
    raw: input,
    hash: seedToUint64(input),
    version: ENGINE_VERSION,
    timestamp: Date.now(),
  };
}

export function createSeedContext(
  seed: PageSeed,
  viewport: ViewportConfig
): SeedContext {
  return {
    seed,
    viewport,
    version: ENGINE_VERSION,
  };
}

export function contextToHash(context: SeedContext): bigint {
  const viewportHash = hashString(
    `${context.viewport.width}x${context.viewport.height}@${context.viewport.pixelRatio}`
  );
  const versionHash = hashString(context.version);
  return combineHashes(context.seed.hash, viewportHash, versionHash);
}

export interface SubsystemSeeds {
  readonly color: PRNG;
  readonly typography: PRNG;
  readonly layout: PRNG;
  readonly motion: PRNG;
  readonly background: PRNG;
  readonly interaction: PRNG;
  readonly content: PRNG;
}

export function createSubsystemSeeds(context: SeedContext): SubsystemSeeds {
  const baseHash = contextToHash(context);

  return {
    color: createPRNG(combineHashes(baseHash, hashString('color'))),
    typography: createPRNG(combineHashes(baseHash, hashString('typography'))),
    layout: createPRNG(combineHashes(baseHash, hashString('layout'))),
    motion: createPRNG(combineHashes(baseHash, hashString('motion'))),
    background: createPRNG(combineHashes(baseHash, hashString('background'))),
    interaction: createPRNG(combineHashes(baseHash, hashString('interaction'))),
    content: createPRNG(combineHashes(baseHash, hashString('content'))),
  };
}

export function seedFromURL(): SeedInput {
  if (typeof window === 'undefined') return 'default';

  const params = new URLSearchParams(window.location.search);
  const seedParam = params.get('seed');

  if (seedParam) return seedParam;

  const pathSeed = window.location.pathname.slice(1);
  if (pathSeed && pathSeed !== '') return pathSeed;

  return 'default';
}

export function seedToURL(seed: SeedInput): string {
  const seedString = typeof seed === 'bigint' ? seed.toString(16) : String(seed);
  return `?seed=${encodeURIComponent(seedString)}`;
}
