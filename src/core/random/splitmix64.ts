/**
 * SplitMix64 PRNG Implementation.
 *
 * A fast, high-quality 64-bit PRNG with excellent statistical properties.
 * Period: 2^64
 *
 * Properties:
 * - Passes BigCrush statistical tests
 * - Very fast (single multiply + xorshifts)
 * - Suitable for seeding other PRNGs
 * - Not cryptographically secure
 *
 * Reference: https://xorshift.di.unimi.it/splitmix64.c
 */

import type { PRNG, PRNGState } from './types';

const GOLDEN = 0x9E3779B97F4A7C15n;
const MUL1 = 0xBF58476D1CE4E5B9n;
const MUL2 = 0x94D049BB133111EBn;

export class SplitMix64 implements PRNG {
  private state: bigint;

  constructor(seed: bigint) {
    this.state = seed & 0xFFFFFFFFFFFFFFFFn;
  }

  /**
   * Core mixing function.
   * Produces high-quality 64-bit output with excellent avalanche.
   */
  private mix(): bigint {
    let z = this.state;
    this.state = (this.state + GOLDEN) & 0xFFFFFFFFFFFFFFFFn;
    z = ((z ^ (z >> 30n)) * MUL1) & 0xFFFFFFFFFFFFFFFFn;
    z = ((z ^ (z >> 27n)) * MUL2) & 0xFFFFFFFFFFFFFFFFn;
    return z ^ (z >> 31n);
  }

  next(): number {
    const value = this.mix();
    return Number(value >> 11n) / 0x1FFFFFFFFFFFFF;
  }

  nextUint32(): number {
    return Number(this.mix() >> 32n);
  }

  nextUint64(): bigint {
    return this.mix();
  }

  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  rangeInt(min: number, max: number): number {
    return Math.floor(this.range(min, max + 1));
  }

  clone(): SplitMix64 {
    const cloned = new SplitMix64(0n);
    cloned.state = this.state;
    return cloned;
  }

  fork(): SplitMix64 {
    const seed = this.mix();
    return new SplitMix64(seed);
  }

  jump(): void {
    this.state = (this.state + (GOLDEN << 64n)) & 0xFFFFFFFFFFFFFFFFn;
  }

  getState(): PRNGState {
    return {
      algorithm: 'splitmix64',
      state: [this.state],
    };
  }

  setState(state: PRNGState): void {
    if (state.algorithm !== 'splitmix64') {
      throw new Error(`Invalid algorithm: expected splitmix64, got ${state.algorithm}`);
    }
    if (state.state.length !== 1) {
      throw new Error(`Invalid state length: expected 1, got ${state.state.length}`);
    }
    this.state = state.state[0]!;
  }
}
