/**
 * Math Engine — Core mathematical utilities.
 *
 * Provides vectors, matrices, interpolation, easing, and constants
 * needed for layout calculations, animations, and procedural generation.
 */

export { vec2, Vec2, type Vec2 as Vec2Type } from './vec2';
export { vec3, Vec3, type Vec3 as Vec3Type } from './vec3';
export { mat3, Mat3, type Mat3 as Mat3Type } from './mat3';
export { Easing, type EasingFunction } from './easing';
export * from './interpolation';
export * from './constants';
