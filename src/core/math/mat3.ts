/**
 * 3x3 Matrix implementation.
 *
 * Column-major order (same as WebGL/Three.js).
 * Used for 2D transforms: rotation, scale, translation, skew.
 *
 * Layout:
 * [0] [3] [6]     [m00] [m01] [m02]
 * [1] [4] [7]  =  [m10] [m11] [m12]
 * [2] [5] [8]     [m20] [m21] [m22]
 */

import type { Vec2 } from './vec2';
import { vec2 } from './vec2';

export interface Mat3 {
  readonly elements: readonly [
    number, number, number,
    number, number, number,
    number, number, number
  ];
}

export function mat3(
  m00: number = 1, m10: number = 0, m20: number = 0,
  m01: number = 0, m11: number = 1, m21: number = 0,
  m02: number = 0, m12: number = 0, m22: number = 1
): Mat3 {
  return {
    elements: [m00, m10, m20, m01, m11, m21, m02, m12, m22],
  };
}

export const Mat3 = {
  identity: mat3(),

  fromArray(arr: ArrayLike<number>): Mat3 {
    return {
      elements: [
        arr[0]!, arr[1]!, arr[2]!,
        arr[3]!, arr[4]!, arr[5]!,
        arr[6]!, arr[7]!, arr[8]!,
      ],
    };
  },

  translation(tx: number, ty: number): Mat3 {
    return mat3(
      1, 0, 0,
      0, 1, 0,
      tx, ty, 1
    );
  },

  rotation(angle: number): Mat3 {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return mat3(
      c, s, 0,
      -s, c, 0,
      0, 0, 1
    );
  },

  scale(sx: number, sy: number = sx): Mat3 {
    return mat3(
      sx, 0, 0,
      0, sy, 0,
      0, 0, 1
    );
  },

  skewX(angle: number): Mat3 {
    return mat3(
      1, 0, 0,
      Math.tan(angle), 1, 0,
      0, 0, 1
    );
  },

  skewY(angle: number): Mat3 {
    return mat3(
      1, Math.tan(angle), 0,
      0, 1, 0,
      0, 0, 1
    );
  },

  multiply(a: Mat3, b: Mat3): Mat3 {
    const ae = a.elements;
    const be = b.elements;

    const a00 = ae[0]!, a10 = ae[1]!, a20 = ae[2]!;
    const a01 = ae[3]!, a11 = ae[4]!, a21 = ae[5]!;
    const a02 = ae[6]!, a12 = ae[7]!, a22 = ae[8]!;

    const b00 = be[0]!, b10 = be[1]!, b20 = be[2]!;
    const b01 = be[3]!, b11 = be[4]!, b21 = be[5]!;
    const b02 = be[6]!, b12 = be[7]!, b22 = be[8]!;

    return {
      elements: [
        a00 * b00 + a01 * b10 + a02 * b20,
        a10 * b00 + a11 * b10 + a12 * b20,
        a20 * b00 + a21 * b10 + a22 * b20,
        a00 * b01 + a01 * b11 + a02 * b21,
        a10 * b01 + a11 * b11 + a12 * b21,
        a20 * b01 + a21 * b11 + a22 * b21,
        a00 * b02 + a01 * b12 + a02 * b22,
        a10 * b02 + a11 * b12 + a12 * b22,
        a20 * b02 + a21 * b12 + a22 * b22,
      ],
    };
  },

  transformPoint(m: Mat3, p: Vec2): Vec2 {
    const e = m.elements;
    const w = e[2]! * p.x + e[5]! * p.y + e[8]!;
    return vec2(
      (e[0]! * p.x + e[3]! * p.y + e[6]!) / w,
      (e[1]! * p.x + e[4]! * p.y + e[7]!) / w
    );
  },

  transformVector(m: Mat3, v: Vec2): Vec2 {
    const e = m.elements;
    return vec2(
      e[0]! * v.x + e[3]! * v.y,
      e[1]! * v.x + e[4]! * v.y
    );
  },

  determinant(m: Mat3): number {
    const e = m.elements;
    return (
      e[0]! * (e[4]! * e[8]! - e[5]! * e[7]!) -
      e[3]! * (e[1]! * e[8]! - e[2]! * e[7]!) +
      e[6]! * (e[1]! * e[5]! - e[2]! * e[4]!)
    );
  },

  invert(m: Mat3): Mat3 | null {
    const e = m.elements;
    const det = Mat3.determinant(m);
    if (det === 0) return null;

    const invDet = 1 / det;

    return {
      elements: [
        (e[4]! * e[8]! - e[5]! * e[7]!) * invDet,
        (e[2]! * e[7]! - e[1]! * e[8]!) * invDet,
        (e[1]! * e[5]! - e[2]! * e[4]!) * invDet,
        (e[5]! * e[6]! - e[3]! * e[8]!) * invDet,
        (e[0]! * e[8]! - e[2]! * e[6]!) * invDet,
        (e[2]! * e[3]! - e[0]! * e[5]!) * invDet,
        (e[3]! * e[7]! - e[4]! * e[6]!) * invDet,
        (e[1]! * e[6]! - e[0]! * e[7]!) * invDet,
        (e[0]! * e[4]! - e[1]! * e[3]!) * invDet,
      ],
    };
  },

  transpose(m: Mat3): Mat3 {
    const e = m.elements;
    return {
      elements: [
        e[0]!, e[3]!, e[6]!,
        e[1]!, e[4]!, e[7]!,
        e[2]!, e[5]!, e[8]!,
      ],
    };
  },

  toCSSMatrix(m: Mat3): string {
    const e = m.elements;
    return `matrix(${e[0]}, ${e[1]}, ${e[3]}, ${e[4]}, ${e[6]}, ${e[7]})`;
  },
} as const;
