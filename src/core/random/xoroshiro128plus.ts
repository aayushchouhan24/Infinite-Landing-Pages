/**
 * xoroshiro128+ PRNG Implementation.
 *
 * A fast, high-quality 64-bit PRNG.
 * Period: 2^128 - 1
 *
 * Properties:
 * - Extremely fast (few operations per output)
 * - Large period suitable for parallel streams
 * - Supports efficient jump operations
 * - Lower bits have lower linear complexity (use upper bits for floats)
 * - Not cryptographically secure
 *
 * Reference: https://prng.di.unimi.it/
 */

import type { PRNG, PRNGState } from './types';
import { SplitMix64 } from './splitmix64';

function rotl(x: bigint, k: number): bigint {
  return ((x << BigInt(k)) | (x >> BigInt(64 - k))) & 0xFFFFFFFFFFFFFFFFn;
}

const JUMP = [0xDF900294D8F554A5n, 0x170865DF4B3201FCn];
const LONG_JUMP = [0xD2A98B26625EEE7Bn, 0xDDDF9B1090AA7AC1n];

export class Xoroshiro128Plus implements PRNG {
  private s0: bigint;
  private s1: bigint;

  constructor(seed: bigint) {
    const seeder = new SplitMix64(seed);
    this.s0 = seeder.nextUint64();
    this.s1 = seeder.nextUint64();

    if (this.s0 === 0n && this.s1 === 0n) {
      this.s0 = 0x853C49E6748FEA9Bn;
      this.s1 = 0xDA3E39CB94B95BDBn;
    }
  }

  private nextRaw(): bigint {
    const s0 = this.s0;
    let s1 = this.s1;
    const result = (s0 + s1) & 0xFFFFFFFFFFFFFFFFn;

    s1 ^= s0;
    this.s0 = rotl(s0, 24) ^ s1 ^ ((s1 << 16n) & 0xFFFFFFFFFFFFFFFFn);
    this.s1 = rotl(s1, 37);

    return result;
  }

  next(): number {
    const value = this.nextRaw();
    return Number(value >> 11n) / 0x1FFFFFFFFFFFFF;
  }

  nextUint32(): number {
    return Number(this.nextRaw() >> 32n);
  }

  nextUint64(): bigint {
    return this.nextRaw();
  }

  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  rangeInt(min: number, max: number): number {
    return Math.floor(this.range(min, max + 1));
  }

  clone(): Xoroshiro128Plus {
    const cloned = new Xoroshiro128Plus(0n);
    cloned.s0 = this.s0;
    cloned.s1 = this.s1;
    return cloned;
  }

  fork(): Xoroshiro128Plus {
    const seed = this.nextUint64();
    return new Xoroshiro128Plus(seed);
  }

  /**
   * Jump ahead by 2^64 steps.
   * Equivalent to calling next() 2^64 times.
   * Used to generate non-overlapping subsequences for parallel computation.
   */
  jump(): void {
    this.jumpWithPolynomial(JUMP);
  }

  /**
   * Jump ahead by 2^96 steps.
   * For generating starting points for parallel streams.
   */
  longJump(): void {
    this.jumpWithPolynomial(LONG_JUMP);
  }

  private jumpWithPolynomial(polynomial: readonly bigint[]): void {
    let s0 = 0n;
    let s1 = 0n;

    for (const p of polynomial) {
      for (let b = 0; b < 64; b++) {
        if (p & (1n << BigInt(b))) {
          s0 ^= this.s0;
          s1 ^= this.s1;
        }
        this.nextRaw();
      }
    }

    this.s0 = s0;
    this.s1 = s1;
  }

  getState(): PRNGState {
    return {
      algorithm: 'xoroshiro128plus',
      state: [this.s0, this.s1],
    };
  }

  setState(state: PRNGState): void {
    if (state.algorithm !== 'xoroshiro128plus') {
      throw new Error(`Invalid algorithm: expected xoroshiro128plus, got ${state.algorithm}`);
    }
    if (state.state.length !== 2) {
      throw new Error(`Invalid state length: expected 2, got ${state.state.length}`);
    }
    this.s0 = state.state[0]!;
    this.s1 = state.state[1]!;
  }
}
