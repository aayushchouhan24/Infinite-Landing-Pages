/**
 * Curl Noise.
 *
 * Divergence-free noise for fluid-like motion.
 * Creates swirling, turbulent patterns ideal for particles and flow fields.
 */

import type { Vec2 } from '../math/vec2';
import type { Vec3 } from '../math/vec3';
import { vec2 } from '../math/vec2';
import { vec3 } from '../math/vec3';

export interface CurlNoise {
  curl2D(x: number, y: number): Vec2;
  curl3D(x: number, y: number, z: number): Vec3;
}

export function createCurlNoise(
  noise: {
    noise2D(x: number, y: number): number;
    noise3D(x: number, y: number, z: number): number;
  },
  epsilon: number = 0.0001
): CurlNoise {
  function curl2D(x: number, y: number): Vec2 {
    const dx = (noise.noise2D(x + epsilon, y) - noise.noise2D(x - epsilon, y)) / (2 * epsilon);
    const dy = (noise.noise2D(x, y + epsilon) - noise.noise2D(x, y - epsilon)) / (2 * epsilon);

    return vec2(dy, -dx);
  }

  function curl3D(x: number, y: number, z: number): Vec3 {
    const eps = epsilon;

    const dNoise_dy_at_z = (noise.noise3D(x, y + eps, z) - noise.noise3D(x, y - eps, z)) / (2 * eps);
    const dNoise_dz_at_y = (noise.noise3D(x, y, z + eps) - noise.noise3D(x, y, z - eps)) / (2 * eps);

    const dNoise_dx_at_z = (noise.noise3D(x + eps, y, z) - noise.noise3D(x - eps, y, z)) / (2 * eps);
    const dNoise_dz_at_x = (noise.noise3D(x, y, z + eps) - noise.noise3D(x, y, z - eps)) / (2 * eps);

    const dNoise_dx_at_y = (noise.noise3D(x + eps, y, z) - noise.noise3D(x - eps, y, z)) / (2 * eps);
    const dNoise_dy_at_x = (noise.noise3D(x, y + eps, z) - noise.noise3D(x, y - eps, z)) / (2 * eps);

    return vec3(
      dNoise_dy_at_z - dNoise_dz_at_y,
      dNoise_dz_at_x - dNoise_dx_at_z,
      dNoise_dx_at_y - dNoise_dy_at_x
    );
  }

  return { curl2D, curl3D };
}
