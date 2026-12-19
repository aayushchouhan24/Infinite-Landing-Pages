/**
 * Hash Engine — Deterministic hash functions for seed generation.
 *
 * Uses xxHash-inspired algorithm for fast, high-quality hashing.
 * All operations are deterministic and produce consistent results
 * across platforms and sessions.
 */

const PRIME64_1 = 0x9E3779B185EBCA87n;
const PRIME64_2 = 0xC2B2AE3D27D4EB4Fn;
const PRIME64_3 = 0x165667B19E3779F9n;
const PRIME64_4 = 0x85EBCA77C2B2AE63n;
const PRIME64_5 = 0x27D4EB2F165667C5n;

/**
 * Rotate left for 64-bit BigInt.
 */
function rotl64(x: bigint, r: number): bigint {
  return ((x << BigInt(r)) | (x >> BigInt(64 - r))) & 0xFFFFFFFFFFFFFFFFn;
}

/**
 * Mix function for avalanche effect.
 */
function mix64(h: bigint): bigint {
  h ^= h >> 33n;
  h = (h * PRIME64_2) & 0xFFFFFFFFFFFFFFFFn;
  h ^= h >> 29n;
  h = (h * PRIME64_3) & 0xFFFFFFFFFFFFFFFFn;
  h ^= h >> 32n;
  return h;
}

/**
 * Hash a string to a 64-bit value.
 * Uses a fast, high-quality algorithm inspired by xxHash.
 */
export function hashString(input: string): bigint {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(input);
  return hashBytes(bytes);
}

/**
 * Hash a number to a 64-bit value.
 * Handles both integers and floats deterministically.
 */
export function hashNumber(input: number): bigint {
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  view.setFloat64(0, input, true);
  const bytes = new Uint8Array(buffer);
  return hashBytes(bytes);
}

/**
 * Hash bytes to a 64-bit value.
 * Core hashing function used by all other hash functions.
 */
export function hashBytes(bytes: Uint8Array): bigint {
  const len = bytes.length;
  let h: bigint;
  let i = 0;

  if (len >= 32) {
    let v1 = PRIME64_1 + PRIME64_2;
    let v2 = PRIME64_2;
    let v3 = 0n;
    let v4 = 0n - PRIME64_1;

    const limit = len - 32;
    while (i <= limit) {
      v1 = processStripe(v1, readU64(bytes, i));
      i += 8;
      v2 = processStripe(v2, readU64(bytes, i));
      i += 8;
      v3 = processStripe(v3, readU64(bytes, i));
      i += 8;
      v4 = processStripe(v4, readU64(bytes, i));
      i += 8;
    }

    h = rotl64(v1, 1) + rotl64(v2, 7) + rotl64(v3, 12) + rotl64(v4, 18);
    h = mergeAccumulator(h, v1);
    h = mergeAccumulator(h, v2);
    h = mergeAccumulator(h, v3);
    h = mergeAccumulator(h, v4);
  } else {
    h = PRIME64_5;
  }

  h = (h + BigInt(len)) & 0xFFFFFFFFFFFFFFFFn;

  while (i + 8 <= len) {
    const k1 = processStripe(0n, readU64(bytes, i));
    h ^= k1;
    h = (rotl64(h, 27) * PRIME64_1 + PRIME64_4) & 0xFFFFFFFFFFFFFFFFn;
    i += 8;
  }

  while (i + 4 <= len) {
    h ^= (BigInt(readU32(bytes, i)) * PRIME64_1) & 0xFFFFFFFFFFFFFFFFn;
    h = (rotl64(h, 23) * PRIME64_2 + PRIME64_3) & 0xFFFFFFFFFFFFFFFFn;
    i += 4;
  }

  while (i < len) {
    h ^= (BigInt(bytes[i]!) * PRIME64_5) & 0xFFFFFFFFFFFFFFFFn;
    h = (rotl64(h, 11) * PRIME64_1) & 0xFFFFFFFFFFFFFFFFn;
    i += 1;
  }

  return mix64(h);
}

function processStripe(acc: bigint, value: bigint): bigint {
  acc = (acc + value * PRIME64_2) & 0xFFFFFFFFFFFFFFFFn;
  acc = rotl64(acc, 31);
  return (acc * PRIME64_1) & 0xFFFFFFFFFFFFFFFFn;
}

function mergeAccumulator(h: bigint, acc: bigint): bigint {
  const val = processStripe(0n, acc);
  h ^= val;
  h = (h * PRIME64_1 + PRIME64_4) & 0xFFFFFFFFFFFFFFFFn;
  return h;
}

function readU64(bytes: Uint8Array, offset: number): bigint {
  let result = 0n;
  for (let i = 0; i < 8; i++) {
    result |= BigInt(bytes[offset + i]!) << BigInt(i * 8);
  }
  return result;
}

function readU32(bytes: Uint8Array, offset: number): number {
  return (
    bytes[offset]! |
    (bytes[offset + 1]! << 8) |
    (bytes[offset + 2]! << 16) |
    (bytes[offset + 3]! << 24)
  ) >>> 0;
}

/**
 * Combine multiple hashes into one.
 * Order matters — different orders produce different results.
 */
export function combineHashes(...hashes: bigint[]): bigint {
  let result = PRIME64_5;
  for (const h of hashes) {
    result ^= mix64(h);
    result = (rotl64(result, 27) * PRIME64_1 + PRIME64_4) & 0xFFFFFFFFFFFFFFFFn;
  }
  return mix64(result);
}

/**
 * Create a derived hash from a base hash and a string key.
 * Useful for creating sub-streams from a master seed.
 */
export function deriveHash(base: bigint, key: string): bigint {
  return combineHashes(base, hashString(key));
}
