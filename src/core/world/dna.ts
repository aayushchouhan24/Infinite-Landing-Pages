/**
 * World DNA — The complete genetic code of an experience.
 *
 * Replaces DesignDNA with a full world specification that
 * drives the 3D scene, shaders, interactions, and content.
 */

import type { PRNG } from '../random/types';
import {
  WORLD_ARCHETYPES,
  type WorldArchetype,
  type CursorEffect,
  type HoverBehavior,
  type ClickEffect,
  type ScrollTransform,
  type ParticleSystemConfig,
} from './archetypes';

export interface WorldDNA {
  readonly seed: string;
  readonly archetype: WorldArchetype;

  readonly environment: GeneratedEnvironment;
  readonly camera: GeneratedCamera;
  readonly interaction: GeneratedInteraction;
  readonly postProcessing: GeneratedPostProcessing;
  readonly content: GeneratedContent;
  readonly palette: WorldPalette;
  readonly timing: WorldTiming;
}

export interface GeneratedEnvironment {
  readonly fogColor: [number, number, number];
  readonly fogDensity: number;
  readonly fogNear: number;
  readonly fogFar: number;
  readonly ambientColor: [number, number, number];
  readonly ambientIntensity: number;
  readonly skyColors: [[number, number, number], [number, number, number]];
  readonly groundReflectivity: number;
  readonly particles: GeneratedParticles | null;
}

export interface GeneratedParticles {
  readonly type: ParticleSystemConfig['type'];
  readonly count: number;
  readonly minSize: number;
  readonly maxSize: number;
  readonly speed: number;
  readonly spread: number;
  readonly color: [number, number, number];
  readonly opacity: number;
  readonly reactivity: number;
}

export interface GeneratedCamera {
  readonly position: [number, number, number];
  readonly target: [number, number, number];
  readonly fov: number;
  readonly near: number;
  readonly far: number;
  readonly driftSpeed: number;
  readonly driftAmplitude: [number, number, number];
  readonly scrollSensitivity: number;
  readonly dofEnabled: boolean;
  readonly dofFocusDistance: number;
  readonly dofAperture: number;
}

export interface GeneratedInteraction {
  readonly cursor: CursorEffect;
  readonly hover: HoverBehavior;
  readonly click: ClickEffect;
  readonly scroll: ScrollTransform;
  readonly responsiveness: number;
  readonly smoothing: number;
}

export interface GeneratedPostProcessing {
  readonly bloomIntensity: number;
  readonly bloomThreshold: number;
  readonly bloomRadius: number;
  readonly chromaticAberration: number;
  readonly vignetteIntensity: number;
  readonly noiseIntensity: number;
  readonly scanlineIntensity: number;
  readonly scanlineDensity: number;
  readonly glitchIntensity: number;
  readonly glitchSpeed: number;
  readonly distortionAmount: number;
}

export interface GeneratedContent {
  readonly typographyStyle: string;
  readonly placement: string;
  readonly revealType: string;
  readonly headingScale: number;
  readonly bodyScale: number;
  readonly fontWeight: number;
  readonly letterSpacing: number;
  readonly lineHeight: number;
  readonly textShadow: boolean;
  readonly textGlow: boolean;
}

export interface WorldPalette {
  readonly primary: [number, number, number];
  readonly secondary: [number, number, number];
  readonly accent: [number, number, number];
  readonly background: [number, number, number];
  readonly surface: [number, number, number];
  readonly text: [number, number, number];
  readonly textSecondary: [number, number, number];
  readonly glow: [number, number, number];
  readonly hueShift: number;
  readonly saturationMod: number;
  readonly lightnessMod: number;
}

export interface WorldTiming {
  readonly introDelay: number;
  readonly introDuration: number;
  readonly transitionSpeed: number;
  readonly animationSpeed: number;
  readonly pulseFrequency: number;
  readonly breathingSpeed: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return [0, 0, 0];
  return [
    parseInt(result[1]!, 16) / 255,
    parseInt(result[2]!, 16) / 255,
    parseInt(result[3]!, 16) / 255,
  ];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  let r, g, b;
  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return [r, g, b];
}

function generateWorldPalette(rng: PRNG, archetype: WorldArchetype): WorldPalette {
  const baseHue = rng.next();
  const hueShift = rng.range(-0.1, 0.1);
  const saturationMod = rng.range(0.8, 1.2);
  const lightnessMod = rng.range(0.9, 1.1);

  const isDark = archetype.environment.ambientIntensity < 0.3;

  const primaryHue = baseHue;
  const secondaryHue = (baseHue + rng.range(0.15, 0.35)) % 1;
  const accentHue = (baseHue + rng.range(0.4, 0.6)) % 1;

  const baseSat = rng.range(0.6, 0.9) * saturationMod;
  const baseLit = isDark ? rng.range(0.5, 0.7) : rng.range(0.4, 0.6);

  return {
    primary: hslToRgb(primaryHue, baseSat, baseLit * lightnessMod),
    secondary: hslToRgb(secondaryHue, baseSat * 0.8, baseLit * 0.9 * lightnessMod),
    accent: hslToRgb(accentHue, Math.min(1, baseSat * 1.2), baseLit * 1.1 * lightnessMod),
    background: isDark
      ? hslToRgb(primaryHue, baseSat * 0.3, 0.05)
      : hslToRgb(primaryHue, baseSat * 0.1, 0.95),
    surface: isDark
      ? hslToRgb(primaryHue, baseSat * 0.2, 0.1)
      : hslToRgb(primaryHue, baseSat * 0.1, 0.9),
    text: isDark ? [0.95, 0.95, 0.95] : [0.1, 0.1, 0.1],
    textSecondary: isDark ? [0.7, 0.7, 0.7] : [0.4, 0.4, 0.4],
    glow: hslToRgb(accentHue, 1, 0.6),
    hueShift,
    saturationMod,
    lightnessMod,
  };
}

function generateEnvironment(rng: PRNG, archetype: WorldArchetype, palette: WorldPalette): GeneratedEnvironment {
  const env = archetype.environment;

  const fogBase = hexToRgb(env.fogColor);
  const fogColor: [number, number, number] = [
    fogBase[0] + rng.range(-0.05, 0.05),
    fogBase[1] + rng.range(-0.05, 0.05),
    fogBase[2] + rng.range(-0.05, 0.05),
  ];

  const particles = env.particleSystem ? {
    type: env.particleSystem.type,
    count: Math.round(env.particleSystem.count * rng.range(0.8, 1.2)),
    minSize: env.particleSystem.size[0] * rng.range(0.8, 1.2),
    maxSize: env.particleSystem.size[1] * rng.range(0.8, 1.2),
    speed: env.particleSystem.speed * rng.range(0.8, 1.2),
    spread: env.particleSystem.spread * rng.range(0.9, 1.1),
    color: palette.accent,
    opacity: rng.range(0.3, 0.8),
    reactivity: env.particleSystem.reactToCursor ? rng.range(0.5, 1) : 0,
  } : null;

  return {
    fogColor,
    fogDensity: env.fogDensity * rng.range(0.8, 1.2),
    fogNear: rng.range(1, 5),
    fogFar: rng.range(50, 150),
    ambientColor: palette.primary,
    ambientIntensity: env.ambientIntensity * rng.range(0.9, 1.1),
    skyColors: [palette.background, palette.surface],
    groundReflectivity: env.groundReflection ? rng.range(0.3, 0.8) : 0,
    particles,
  };
}

function generateCamera(rng: PRNG, archetype: WorldArchetype): GeneratedCamera {
  const cam = archetype.camera;

  const distance = rng.range(8, 15);
  const angle = rng.range(0, Math.PI * 2);
  const height = rng.range(2, 6);

  return {
    position: [
      Math.cos(angle) * distance,
      height,
      Math.sin(angle) * distance,
    ],
    target: [0, rng.range(0, 2), 0],
    fov: cam.fov + rng.range(-5, 5),
    near: 0.1,
    far: 1000,
    driftSpeed: cam.driftSpeed * rng.range(0.8, 1.2),
    driftAmplitude: [
      cam.driftAmount * rng.range(0.5, 1.5),
      cam.driftAmount * rng.range(0.3, 1),
      cam.driftAmount * rng.range(0.5, 1.5),
    ],
    scrollSensitivity: rng.range(0.5, 1.5),
    dofEnabled: cam.depthOfField,
    dofFocusDistance: cam.dofFocusDistance * rng.range(0.8, 1.2),
    dofAperture: cam.dofBokehScale * rng.range(0.01, 0.05),
  };
}

function generateInteraction(rng: PRNG, archetype: WorldArchetype): GeneratedInteraction {
  return {
    cursor: archetype.interaction.cursorEffect,
    hover: archetype.interaction.hoverBehavior,
    click: archetype.interaction.clickEffect,
    scroll: archetype.interaction.scrollTransform,
    responsiveness: rng.range(0.6, 1),
    smoothing: rng.range(0.05, 0.15),
  };
}

function generatePostProcessing(rng: PRNG, archetype: WorldArchetype): GeneratedPostProcessing {
  const pp = archetype.postProcessing;

  return {
    bloomIntensity: pp.bloom.enabled ? pp.bloom.intensity * rng.range(0.8, 1.2) : 0,
    bloomThreshold: pp.bloom.threshold * rng.range(0.9, 1.1),
    bloomRadius: rng.range(0.5, 1),
    chromaticAberration: pp.chromaticAberration.enabled ? pp.chromaticAberration.offset * rng.range(0.8, 1.2) : 0,
    vignetteIntensity: pp.vignette.enabled ? pp.vignette.darkness * rng.range(0.8, 1.2) : 0,
    noiseIntensity: pp.noise.enabled ? pp.noise.opacity * rng.range(0.8, 1.2) : 0,
    scanlineIntensity: pp.scanlines.enabled ? rng.range(0.1, 0.3) : 0,
    scanlineDensity: pp.scanlines.density * rng.range(0.9, 1.1),
    glitchIntensity: pp.glitch.enabled ? pp.glitch.intensity * rng.range(0.8, 1.2) : 0,
    glitchSpeed: rng.range(0.5, 2),
    distortionAmount: pp.distortion.enabled ? pp.distortion.amount * rng.range(0.8, 1.2) : 0,
  };
}

function generateContent(rng: PRNG, archetype: WorldArchetype): GeneratedContent {
  const content = archetype.content;

  return {
    typographyStyle: content.typographyStyle,
    placement: content.contentPlacement,
    revealType: content.revealAnimation,
    headingScale: rng.range(3, 5),
    bodyScale: rng.range(1, 1.25),
    fontWeight: rng.rangeInt(400, 700),
    letterSpacing: rng.range(-0.02, 0.05),
    lineHeight: rng.range(1.2, 1.6),
    textShadow: rng.next() > 0.5,
    textGlow: rng.next() > 0.6,
  };
}

function generateTiming(rng: PRNG, archetype: WorldArchetype): WorldTiming {
  const isEnergetic = archetype.camera.driftSpeed > 0.04;

  return {
    introDelay: rng.range(0.2, 0.5),
    introDuration: rng.range(1, 2),
    transitionSpeed: isEnergetic ? rng.range(0.3, 0.6) : rng.range(0.6, 1.2),
    animationSpeed: isEnergetic ? rng.range(1, 1.5) : rng.range(0.5, 1),
    pulseFrequency: rng.range(0.5, 2),
    breathingSpeed: rng.range(0.02, 0.08),
  };
}

export function generateWorldDNA(rng: PRNG, seed: string, archetypeId?: string): WorldDNA {
  let archetype: WorldArchetype;

  if (archetypeId) {
    const found = WORLD_ARCHETYPES.find(a => a.id === archetypeId);
    if (!found) throw new Error(`Unknown archetype: ${archetypeId}`);
    archetype = found;
  } else {
    const index = rng.rangeInt(0, WORLD_ARCHETYPES.length - 1);
    archetype = WORLD_ARCHETYPES[index]!;
  }

  const palette = generateWorldPalette(rng, archetype);

  return {
    seed,
    archetype,
    environment: generateEnvironment(rng, archetype, palette),
    camera: generateCamera(rng, archetype),
    interaction: generateInteraction(rng, archetype),
    postProcessing: generatePostProcessing(rng, archetype),
    content: generateContent(rng, archetype),
    palette,
    timing: generateTiming(rng, archetype),
  };
}

export function serializeWorldDNA(dna: WorldDNA): string {
  return JSON.stringify(dna);
}

export function deserializeWorldDNA(json: string): WorldDNA {
  return JSON.parse(json);
}
