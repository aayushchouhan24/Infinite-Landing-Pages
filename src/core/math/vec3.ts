/**
 * 3D Vector implementation.
 *
 * Immutable by design — all operations return new vectors.
 * Essential for 3D backgrounds, shaders, and depth calculations.
 */

export interface Vec3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export function vec3(x: number = 0, y: number = 0, z: number = 0): Vec3 {
  return { x, y, z };
}

export const Vec3 = {
  zero: vec3(0, 0, 0),
  one: vec3(1, 1, 1),
  up: vec3(0, 1, 0),
  down: vec3(0, -1, 0),
  left: vec3(-1, 0, 0),
  right: vec3(1, 0, 0),
  forward: vec3(0, 0, -1),
  back: vec3(0, 0, 1),

  add(a: Vec3, b: Vec3): Vec3 {
    return vec3(a.x + b.x, a.y + b.y, a.z + b.z);
  },

  sub(a: Vec3, b: Vec3): Vec3 {
    return vec3(a.x - b.x, a.y - b.y, a.z - b.z);
  },

  mul(v: Vec3, scalar: number): Vec3 {
    return vec3(v.x * scalar, v.y * scalar, v.z * scalar);
  },

  div(v: Vec3, scalar: number): Vec3 {
    return vec3(v.x / scalar, v.y / scalar, v.z / scalar);
  },

  dot(a: Vec3, b: Vec3): number {
    return a.x * b.x + a.y * b.y + a.z * b.z;
  },

  cross(a: Vec3, b: Vec3): Vec3 {
    return vec3(
      a.y * b.z - a.z * b.y,
      a.z * b.x - a.x * b.z,
      a.x * b.y - a.y * b.x
    );
  },

  length(v: Vec3): number {
    return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
  },

  lengthSq(v: Vec3): number {
    return v.x * v.x + v.y * v.y + v.z * v.z;
  },

  normalize(v: Vec3): Vec3 {
    const len = Vec3.length(v);
    if (len === 0) return vec3(0, 0, 0);
    return vec3(v.x / len, v.y / len, v.z / len);
  },

  distance(a: Vec3, b: Vec3): number {
    return Vec3.length(Vec3.sub(b, a));
  },

  distanceSq(a: Vec3, b: Vec3): number {
    return Vec3.lengthSq(Vec3.sub(b, a));
  },

  lerp(a: Vec3, b: Vec3, t: number): Vec3 {
    return vec3(
      a.x + (b.x - a.x) * t,
      a.y + (b.y - a.y) * t,
      a.z + (b.z - a.z) * t
    );
  },

  reflect(v: Vec3, normal: Vec3): Vec3 {
    const d = 2 * Vec3.dot(v, normal);
    return vec3(
      v.x - d * normal.x,
      v.y - d * normal.y,
      v.z - d * normal.z
    );
  },

  min(a: Vec3, b: Vec3): Vec3 {
    return vec3(
      Math.min(a.x, b.x),
      Math.min(a.y, b.y),
      Math.min(a.z, b.z)
    );
  },

  max(a: Vec3, b: Vec3): Vec3 {
    return vec3(
      Math.max(a.x, b.x),
      Math.max(a.y, b.y),
      Math.max(a.z, b.z)
    );
  },

  clamp(v: Vec3, min: Vec3, max: Vec3): Vec3 {
    return vec3(
      Math.max(min.x, Math.min(max.x, v.x)),
      Math.max(min.y, Math.min(max.y, v.y)),
      Math.max(min.z, Math.min(max.z, v.z))
    );
  },

  floor(v: Vec3): Vec3 {
    return vec3(Math.floor(v.x), Math.floor(v.y), Math.floor(v.z));
  },

  ceil(v: Vec3): Vec3 {
    return vec3(Math.ceil(v.x), Math.ceil(v.y), Math.ceil(v.z));
  },

  round(v: Vec3): Vec3 {
    return vec3(Math.round(v.x), Math.round(v.y), Math.round(v.z));
  },

  abs(v: Vec3): Vec3 {
    return vec3(Math.abs(v.x), Math.abs(v.y), Math.abs(v.z));
  },

  negate(v: Vec3): Vec3 {
    return vec3(-v.x, -v.y, -v.z);
  },

  equals(a: Vec3, b: Vec3, epsilon: number = 1e-10): boolean {
    return (
      Math.abs(a.x - b.x) < epsilon &&
      Math.abs(a.y - b.y) < epsilon &&
      Math.abs(a.z - b.z) < epsilon
    );
  },

  random(rng: { next(): number }, scale: number = 1): Vec3 {
    const theta = rng.next() * Math.PI * 2;
    const phi = Math.acos(2 * rng.next() - 1);
    const r = scale;
    return vec3(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
  },

  fromSpherical(radius: number, theta: number, phi: number): Vec3 {
    return vec3(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );
  },

  toSpherical(v: Vec3): { radius: number; theta: number; phi: number } {
    const radius = Vec3.length(v);
    return {
      radius,
      theta: Math.atan2(v.z, v.x),
      phi: radius === 0 ? 0 : Math.acos(v.y / radius),
    };
  },
} as const;
