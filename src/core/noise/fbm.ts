/**
 * Fractal Brownian Motion (fBm).
 *
 * Layered noise with configurable octaves, lacunarity, and persistence.
 * Creates natural-looking detail at multiple scales.
 */

export interface FBMConfig {
  octaves: number;
  lacunarity: number;
  persistence: number;
  amplitude: number;
  frequency: number;
}

export const DEFAULT_FBM_CONFIG: FBMConfig = {
  octaves: 6,
  lacunarity: 2.0,
  persistence: 0.5,
  amplitude: 1.0,
  frequency: 1.0,
};

export interface FBMNoise {
  fbm2D(x: number, y: number): number;
  fbm3D(x: number, y: number, z: number): number;
  ridged2D(x: number, y: number): number;
  ridged3D(x: number, y: number, z: number): number;
  turbulence2D(x: number, y: number): number;
  turbulence3D(x: number, y: number, z: number): number;
}

export function createFBM(
  noise: { noise2D(x: number, y: number): number; noise3D(x: number, y: number, z: number): number },
  config: Partial<FBMConfig> = {}
): FBMNoise {
  const cfg = { ...DEFAULT_FBM_CONFIG, ...config };

  function fbm2D(x: number, y: number): number {
    let value = 0;
    let amplitude = cfg.amplitude;
    let frequency = cfg.frequency;
    let maxValue = 0;

    for (let i = 0; i < cfg.octaves; i++) {
      value += amplitude * noise.noise2D(x * frequency, y * frequency);
      maxValue += amplitude;
      amplitude *= cfg.persistence;
      frequency *= cfg.lacunarity;
    }

    return value / maxValue;
  }

  function fbm3D(x: number, y: number, z: number): number {
    let value = 0;
    let amplitude = cfg.amplitude;
    let frequency = cfg.frequency;
    let maxValue = 0;

    for (let i = 0; i < cfg.octaves; i++) {
      value += amplitude * noise.noise3D(x * frequency, y * frequency, z * frequency);
      maxValue += amplitude;
      amplitude *= cfg.persistence;
      frequency *= cfg.lacunarity;
    }

    return value / maxValue;
  }

  function ridged2D(x: number, y: number): number {
    let value = 0;
    let amplitude = cfg.amplitude;
    let frequency = cfg.frequency;
    let weight = 1;

    for (let i = 0; i < cfg.octaves; i++) {
      let signal = noise.noise2D(x * frequency, y * frequency);
      signal = 1 - Math.abs(signal);
      signal *= signal;
      signal *= weight;
      weight = Math.min(1, Math.max(0, signal * 2));
      value += signal * amplitude;
      amplitude *= cfg.persistence;
      frequency *= cfg.lacunarity;
    }

    return value;
  }

  function ridged3D(x: number, y: number, z: number): number {
    let value = 0;
    let amplitude = cfg.amplitude;
    let frequency = cfg.frequency;
    let weight = 1;

    for (let i = 0; i < cfg.octaves; i++) {
      let signal = noise.noise3D(x * frequency, y * frequency, z * frequency);
      signal = 1 - Math.abs(signal);
      signal *= signal;
      signal *= weight;
      weight = Math.min(1, Math.max(0, signal * 2));
      value += signal * amplitude;
      amplitude *= cfg.persistence;
      frequency *= cfg.lacunarity;
    }

    return value;
  }

  function turbulence2D(x: number, y: number): number {
    let value = 0;
    let amplitude = cfg.amplitude;
    let frequency = cfg.frequency;
    let maxValue = 0;

    for (let i = 0; i < cfg.octaves; i++) {
      value += amplitude * Math.abs(noise.noise2D(x * frequency, y * frequency));
      maxValue += amplitude;
      amplitude *= cfg.persistence;
      frequency *= cfg.lacunarity;
    }

    return value / maxValue;
  }

  function turbulence3D(x: number, y: number, z: number): number {
    let value = 0;
    let amplitude = cfg.amplitude;
    let frequency = cfg.frequency;
    let maxValue = 0;

    for (let i = 0; i < cfg.octaves; i++) {
      value += amplitude * Math.abs(noise.noise3D(x * frequency, y * frequency, z * frequency));
      maxValue += amplitude;
      amplitude *= cfg.persistence;
      frequency *= cfg.lacunarity;
    }

    return value / maxValue;
  }

  return { fbm2D, fbm3D, ridged2D, ridged3D, turbulence2D, turbulence3D };
}
