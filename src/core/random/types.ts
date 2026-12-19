/**
 * Core types for the Random Engine.
 *
 * All randomness in this system flows through PRNG interfaces.
 * No Math.random() allowed anywhere in the codebase.
 */

/**
 * Core PRNG interface that all random generators must implement.
 * Supports deterministic reproduction via clone/fork/jump operations.
 */
export interface PRNG {
  /** Generate next random float in [0, 1) */
  next(): number;

  /** Generate next random 32-bit unsigned integer */
  nextUint32(): number;

  /** Generate next random 64-bit unsigned integer as BigInt */
  nextUint64(): bigint;

  /** Generate random float in [min, max) */
  range(min: number, max: number): number;

  /** Generate random integer in [min, max] inclusive */
  rangeInt(min: number, max: number): number;

  /** Create independent clone with same state */
  clone(): PRNG;

  /** Fork into new independent stream (advances state) */
  fork(): PRNG;

  /** Jump ahead by 2^64 steps (for parallel streams) */
  jump(): void;

  /** Get serializable state for persistence */
  getState(): PRNGState;

  /** Restore from serialized state */
  setState(state: PRNGState): void;
}

/**
 * Serializable PRNG state for persistence and reproduction.
 */
export interface PRNGState {
  readonly algorithm: 'splitmix64' | 'pcg32' | 'xoroshiro128plus';
  readonly state: readonly bigint[];
}

/**
 * Seed input types supported by the system.
 */
export type SeedInput = string | number | bigint | Uint8Array;

/**
 * Configuration for creating a seeded PRNG.
 */
export interface PRNGConfig {
  readonly seed: SeedInput;
  readonly algorithm?: PRNGState['algorithm'];
}
