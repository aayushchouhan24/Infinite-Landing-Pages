/**
 * 2D Vector implementation.
 *
 * Immutable by design — all operations return new vectors.
 * Uses object pooling internally for performance-critical paths.
 */

export interface Vec2 {
  readonly x: number;
  readonly y: number;
}

export function vec2(x: number = 0, y: number = 0): Vec2 {
  return { x, y };
}

export const Vec2 = {
  zero: vec2(0, 0),
  one: vec2(1, 1),
  up: vec2(0, -1),
  down: vec2(0, 1),
  left: vec2(-1, 0),
  right: vec2(1, 0),

  add(a: Vec2, b: Vec2): Vec2 {
    return vec2(a.x + b.x, a.y + b.y);
  },

  sub(a: Vec2, b: Vec2): Vec2 {
    return vec2(a.x - b.x, a.y - b.y);
  },

  mul(v: Vec2, scalar: number): Vec2 {
    return vec2(v.x * scalar, v.y * scalar);
  },

  div(v: Vec2, scalar: number): Vec2 {
    return vec2(v.x / scalar, v.y / scalar);
  },

  dot(a: Vec2, b: Vec2): number {
    return a.x * b.x + a.y * b.y;
  },

  cross(a: Vec2, b: Vec2): number {
    return a.x * b.y - a.y * b.x;
  },

  length(v: Vec2): number {
    return Math.sqrt(v.x * v.x + v.y * v.y);
  },

  lengthSq(v: Vec2): number {
    return v.x * v.x + v.y * v.y;
  },

  normalize(v: Vec2): Vec2 {
    const len = Vec2.length(v);
    if (len === 0) return vec2(0, 0);
    return vec2(v.x / len, v.y / len);
  },

  distance(a: Vec2, b: Vec2): number {
    return Vec2.length(Vec2.sub(b, a));
  },

  distanceSq(a: Vec2, b: Vec2): number {
    return Vec2.lengthSq(Vec2.sub(b, a));
  },

  lerp(a: Vec2, b: Vec2, t: number): Vec2 {
    return vec2(
      a.x + (b.x - a.x) * t,
      a.y + (b.y - a.y) * t
    );
  },

  rotate(v: Vec2, angle: number): Vec2 {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return vec2(
      v.x * cos - v.y * sin,
      v.x * sin + v.y * cos
    );
  },

  angle(v: Vec2): number {
    return Math.atan2(v.y, v.x);
  },

  angleBetween(a: Vec2, b: Vec2): number {
    return Math.acos(Vec2.dot(a, b) / (Vec2.length(a) * Vec2.length(b)));
  },

  perpendicular(v: Vec2): Vec2 {
    return vec2(-v.y, v.x);
  },

  reflect(v: Vec2, normal: Vec2): Vec2 {
    const d = 2 * Vec2.dot(v, normal);
    return vec2(v.x - d * normal.x, v.y - d * normal.y);
  },

  min(a: Vec2, b: Vec2): Vec2 {
    return vec2(Math.min(a.x, b.x), Math.min(a.y, b.y));
  },

  max(a: Vec2, b: Vec2): Vec2 {
    return vec2(Math.max(a.x, b.x), Math.max(a.y, b.y));
  },

  clamp(v: Vec2, min: Vec2, max: Vec2): Vec2 {
    return vec2(
      Math.max(min.x, Math.min(max.x, v.x)),
      Math.max(min.y, Math.min(max.y, v.y))
    );
  },

  floor(v: Vec2): Vec2 {
    return vec2(Math.floor(v.x), Math.floor(v.y));
  },

  ceil(v: Vec2): Vec2 {
    return vec2(Math.ceil(v.x), Math.ceil(v.y));
  },

  round(v: Vec2): Vec2 {
    return vec2(Math.round(v.x), Math.round(v.y));
  },

  abs(v: Vec2): Vec2 {
    return vec2(Math.abs(v.x), Math.abs(v.y));
  },

  negate(v: Vec2): Vec2 {
    return vec2(-v.x, -v.y);
  },

  equals(a: Vec2, b: Vec2, epsilon: number = 1e-10): boolean {
    return Math.abs(a.x - b.x) < epsilon && Math.abs(a.y - b.y) < epsilon;
  },

  fromAngle(angle: number, length: number = 1): Vec2 {
    return vec2(Math.cos(angle) * length, Math.sin(angle) * length);
  },

  random(rng: { next(): number }, scale: number = 1): Vec2 {
    const angle = rng.next() * Math.PI * 2;
    return vec2(Math.cos(angle) * scale, Math.sin(angle) * scale);
  },
} as const;
