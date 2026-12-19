/**
 * PCG32 PRNG Implementation.
 *
 * Permuted Congruential Generator with 32-bit output.
 * Period: 2^64 with 2^63 possible streams
 *
 * Properties:
 * - Excellent statistical quality (passes PractRand)
 * - Multiple independent streams via increment parameter
 * - Predictable jump/advance operations
 * - Compact state (128 bits)
 * - Not cryptographically secure
 *
 * Reference: https://www.pcg-random.org/
 */

import type { PRNG, PRNGState } from './types';

const MULTIPLIER = 6364136223846793005n;

export class PCG32 implements PRNG {
  private state: bigint;
  private increment: bigint;

  constructor(seed: bigint, stream: bigint = 1n) {
    this.state = 0n;
    this.increment = ((stream << 1n) | 1n) & 0xFFFFFFFFFFFFFFFFn;
    this.step();
    this.state = (this.state + seed) & 0xFFFFFFFFFFFFFFFFn;
    this.step();
  }

  /**
   * Advance the LCG state by one step.
   */
  private step(): void {
    this.state = (this.state * MULTIPLIER + this.increment) & 0xFFFFFFFFFFFFFFFFn;
  }

  /**
   * Generate 32-bit output using XSH-RR output function.
   * XorShift-High then Random-Rotate.
   */
  private output(): number {
    const oldState = this.state;
    this.step();

    const xorshifted = Number(((oldState >> 18n) ^ oldState) >> 27n);
    const rot = Number(oldState >> 59n);
    return ((xorshifted >>> rot) | (xorshifted << ((-rot) & 31))) >>> 0;
  }

  next(): number {
    return this.output() / 0x100000000;
  }

  nextUint32(): number {
    return this.output();
  }

  nextUint64(): bigint {
    const high = BigInt(this.output());
    const low = BigInt(this.output());
    return (high << 32n) | low;
  }

  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  rangeInt(min: number, max: number): number {
    const range = max - min + 1;
    if (range <= 0) return min;

    const threshold = (0x100000000 - range) % range;
    let r: number;
    do {
      r = this.output();
    } while (r < threshold);

    return min + (r % range);
  }

  clone(): PCG32 {
    const cloned = new PCG32(0n, 0n);
    cloned.state = this.state;
    cloned.increment = this.increment;
    return cloned;
  }

  fork(): PCG32 {
    const seed = this.nextUint64();
    const stream = this.nextUint64();
    return new PCG32(seed, stream);
  }

  /**
   * Jump ahead by 2^64 steps.
   * Computed using the same LCG math but with precomputed multiplier.
   */
  jump(): void {
    this.advance(0x8000000000000000n);
  }

  /**
   * Advance the generator by delta steps.
   * Uses O(log n) algorithm based on LCG properties.
   */
  advance(delta: bigint): void {
    let curMult = MULTIPLIER;
    let curPlus = this.increment;
    let accMult = 1n;
    let accPlus = 0n;

    delta = delta & 0xFFFFFFFFFFFFFFFFn;

    while (delta > 0n) {
      if (delta & 1n) {
        accMult = (accMult * curMult) & 0xFFFFFFFFFFFFFFFFn;
        accPlus = (accPlus * curMult + curPlus) & 0xFFFFFFFFFFFFFFFFn;
      }
      curPlus = ((curMult + 1n) * curPlus) & 0xFFFFFFFFFFFFFFFFn;
      curMult = (curMult * curMult) & 0xFFFFFFFFFFFFFFFFn;
      delta >>= 1n;
    }

    this.state = (accMult * this.state + accPlus) & 0xFFFFFFFFFFFFFFFFn;
  }

  getState(): PRNGState {
    return {
      algorithm: 'pcg32',
      state: [this.state, this.increment],
    };
  }

  setState(state: PRNGState): void {
    if (state.algorithm !== 'pcg32') {
      throw new Error(`Invalid algorithm: expected pcg32, got ${state.algorithm}`);
    }
    if (state.state.length !== 2) {
      throw new Error(`Invalid state length: expected 2, got ${state.state.length}`);
    }
    this.state = state.state[0]!;
    this.increment = state.state[1]!;
  }
}
