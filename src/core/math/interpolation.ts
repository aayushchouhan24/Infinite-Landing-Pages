/**
 * Interpolation utilities.
 *
 * Functions for smooth transitions between values.
 */

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function inverseLerp(a: number, b: number, v: number): number {
  return (v - a) / (b - a);
}

export function remap(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  const t = inverseLerp(inMin, inMax, value);
  return lerp(outMin, outMax, t);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function saturate(value: number): number {
  return clamp(value, 0, 1);
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = saturate((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = saturate((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function mix(a: number, b: number, t: number): number {
  return a * (1 - t) + b * t;
}

export function step(edge: number, x: number): number {
  return x < edge ? 0 : 1;
}

export function fract(x: number): number {
  return x - Math.floor(x);
}

export function mod(x: number, y: number): number {
  return x - y * Math.floor(x / y);
}

export function wrap(value: number, min: number, max: number): number {
  const range = max - min;
  return min + mod(value - min, range);
}

export function pingPong(t: number, length: number): number {
  const mod = t % (length * 2);
  return length - Math.abs(mod - length);
}

export function hermite(t: number): number {
  return t * t * (3 - 2 * t);
}

export function quintic(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function catmullRom(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number
): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (
    (2 * p1) +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3
  );
}

export function bezierQuadratic(
  p0: number,
  p1: number,
  p2: number,
  t: number
): number {
  const mt = 1 - t;
  return mt * mt * p0 + 2 * mt * t * p1 + t * t * p2;
}

export function bezierCubic(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number
): number {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return mt2 * mt * p0 + 3 * mt2 * t * p1 + 3 * mt * t2 * p2 + t2 * t * p3;
}
