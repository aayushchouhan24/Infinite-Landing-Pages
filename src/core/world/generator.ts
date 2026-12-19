/**
 * World Generator — Converts blueprints to renderable WorldDNA
 *
 * Takes a blueprint ID or lets PRNG pick one, then generates
 * all the specific parameters needed to render the world.
 */

import type { PRNG } from '../random/types';
import { WORLD_BLUEPRINTS, type WorldBlueprint, type InteractionModel, type MotionLanguage, type PostFxPreset, type PalettePreset, type VisualTheme } from './blueprints';
import type { WorldDNA, GeneratedEnvironment, GeneratedCamera, GeneratedInteraction, GeneratedPostProcessing, GeneratedContent, WorldPalette, WorldTiming } from './dna';
import { WORLD_ARCHETYPES, type WorldArchetype } from './archetypes';

const PALETTE_COLORS: Record<PalettePreset, { primary: [number, number, number]; secondary: [number, number, number]; accent: [number, number, number]; background: [number, number, number] }> = {
  'midnight-blue': { primary: [0.2, 0.3, 0.8], secondary: [0.1, 0.15, 0.4], accent: [0.4, 0.5, 1.0], background: [0.02, 0.03, 0.08] },
  'sunset-warm': { primary: [1.0, 0.5, 0.2], secondary: [0.8, 0.3, 0.1], accent: [1.0, 0.8, 0.3], background: [0.15, 0.05, 0.02] },
  'forest-green': { primary: [0.2, 0.8, 0.4], secondary: [0.1, 0.5, 0.2], accent: [0.4, 1.0, 0.6], background: [0.02, 0.08, 0.03] },
  'cyber-pink': { primary: [1.0, 0.2, 0.6], secondary: [0.8, 0.1, 0.4], accent: [1.0, 0.4, 0.8], background: [0.08, 0.02, 0.05] },
  'ocean-deep': { primary: [0.1, 0.4, 0.7], secondary: [0.05, 0.2, 0.5], accent: [0.2, 0.6, 0.9], background: [0.01, 0.03, 0.06] },
  'arctic-white': { primary: [0.9, 0.95, 1.0], secondary: [0.7, 0.8, 0.9], accent: [0.6, 0.8, 1.0], background: [0.95, 0.97, 1.0] },
  'volcanic-red': { primary: [1.0, 0.2, 0.1], secondary: [0.8, 0.1, 0.05], accent: [1.0, 0.5, 0.2], background: [0.1, 0.02, 0.01] },
  'royal-purple': { primary: [0.6, 0.2, 0.8], secondary: [0.4, 0.1, 0.6], accent: [0.8, 0.4, 1.0], background: [0.05, 0.02, 0.08] },
  'golden-hour': { primary: [1.0, 0.8, 0.4], secondary: [0.9, 0.6, 0.2], accent: [1.0, 0.9, 0.6], background: [0.12, 0.08, 0.03] },
  'monochrome-dark': { primary: [0.8, 0.8, 0.8], secondary: [0.5, 0.5, 0.5], accent: [1.0, 1.0, 1.0], background: [0.05, 0.05, 0.05] },
  'monochrome-light': { primary: [0.3, 0.3, 0.3], secondary: [0.5, 0.5, 0.5], accent: [0.1, 0.1, 0.1], background: [0.95, 0.95, 0.95] },
  'rainbow-spectrum': { primary: [1.0, 0.3, 0.3], secondary: [0.3, 1.0, 0.3], accent: [0.3, 0.3, 1.0], background: [0.05, 0.05, 0.08] },
  'earth-tones': { primary: [0.6, 0.4, 0.2], secondary: [0.4, 0.3, 0.15], accent: [0.8, 0.6, 0.3], background: [0.1, 0.08, 0.05] },
  'neon-nights': { primary: [0.0, 1.0, 0.8], secondary: [1.0, 0.0, 0.5], accent: [1.0, 1.0, 0.0], background: [0.02, 0.02, 0.05] },
  'pastel-dream': { primary: [0.9, 0.7, 0.8], secondary: [0.7, 0.8, 0.9], accent: [0.8, 0.9, 0.7], background: [0.98, 0.96, 0.97] },
};

function generatePaletteFromPreset(rng: PRNG, preset: PalettePreset, theme: VisualTheme): WorldPalette {
  const colors = PALETTE_COLORS[preset];
  const isDark = theme === 'dark-void' || theme === 'neon-cyber' || theme === 'deep-saturated';

  const vary = (c: [number, number, number], amount: number): [number, number, number] => [
    Math.max(0, Math.min(1, c[0] + rng.range(-amount, amount))),
    Math.max(0, Math.min(1, c[1] + rng.range(-amount, amount))),
    Math.max(0, Math.min(1, c[2] + rng.range(-amount, amount))),
  ];

  return {
    primary: vary(colors.primary, 0.05),
    secondary: vary(colors.secondary, 0.05),
    accent: vary(colors.accent, 0.05),
    background: vary(colors.background, 0.02),
    surface: isDark
      ? vary([colors.background[0] + 0.05, colors.background[1] + 0.05, colors.background[2] + 0.05], 0.02)
      : vary([colors.background[0] - 0.05, colors.background[1] - 0.05, colors.background[2] - 0.05], 0.02),
    text: isDark ? [0.95, 0.95, 0.95] : [0.1, 0.1, 0.1],
    textSecondary: isDark ? [0.7, 0.7, 0.7] : [0.4, 0.4, 0.4],
    glow: colors.accent,
    hueShift: rng.range(-0.05, 0.05),
    saturationMod: rng.range(0.9, 1.1),
    lightnessMod: rng.range(0.95, 1.05),
  };
}

function generateEnvironmentFromBlueprint(rng: PRNG, blueprint: WorldBlueprint, palette: WorldPalette): GeneratedEnvironment {
  const hasFog = blueprint.theme !== 'light-ethereal' && blueprint.theme !== 'paper';
  const hasParticles = blueprint.shader === 'particle-field' || blueprint.shader === 'stars' || blueprint.category === 'cosmic' || blueprint.category === 'nature';

  return {
    fogColor: palette.background,
    fogDensity: hasFog ? rng.range(0.01, 0.03) : 0,
    fogNear: rng.range(2, 8),
    fogFar: rng.range(80, 150),
    ambientColor: palette.primary,
    ambientIntensity: blueprint.theme === 'dark-void' ? rng.range(0.1, 0.2) : rng.range(0.3, 0.5),
    skyColors: [palette.background, palette.surface],
    groundReflectivity: blueprint.theme === 'metallic' || blueprint.theme === 'glass' ? rng.range(0.4, 0.8) : 0,
    particles: hasParticles ? {
      type: blueprint.category === 'cosmic' ? 'stars' : blueprint.category === 'nature' ? 'fireflies' : 'dust',
      count: Math.round(rng.range(500, 2000)),
      minSize: rng.range(0.01, 0.02),
      maxSize: rng.range(0.03, 0.06),
      speed: rng.range(0.1, 0.5),
      spread: rng.range(20, 40),
      color: palette.accent,
      opacity: rng.range(0.4, 0.8),
      reactivity: blueprint.interaction !== 'none' ? rng.range(0.5, 1) : 0,
    } : null,
  };
}

function generateCameraFromBlueprint(rng: PRNG, blueprint: WorldBlueprint): GeneratedCamera {
  const isStatic = blueprint.motion === 'mechanical-tick' || blueprint.category === 'minimal';
  const hasDOF = blueprint.postFx === 'cinematic-bloom' || blueprint.postFx === 'dreamy-blur';

  return {
    position: [rng.range(-5, 5), rng.range(2, 6), rng.range(8, 15)],
    target: [0, rng.range(0, 2), 0],
    fov: rng.range(45, 70),
    near: 0.1,
    far: 1000,
    driftSpeed: isStatic ? 0 : rng.range(0.01, 0.05),
    driftAmplitude: isStatic ? [0, 0, 0] : [rng.range(0.5, 2), rng.range(0.3, 1), rng.range(0.5, 2)],
    scrollSensitivity: rng.range(0.5, 1.5),
    dofEnabled: hasDOF,
    dofFocusDistance: rng.range(5, 12),
    dofAperture: rng.range(0.01, 0.04),
  };
}

function mapInteractionModel(model: InteractionModel): GeneratedInteraction['cursor'] {
  switch (model) {
    case 'gravity-attract': return { type: 'gravity', strength: 2, radius: 5 };
    case 'gravity-repel': return { type: 'repel', strength: 2, radius: 5 };
    case 'ripple': return { type: 'ripple', amplitude: 0.5, frequency: 2 };
    case 'distort': return { type: 'distort', amount: 0.3 };
    case 'light-source': return { type: 'light', intensity: 2, color: '#ffffff' };
    case 'trail': return { type: 'trail', length: 20, decay: 0.9 };
    case 'magnetic': return { type: 'magnetic', strength: 1.5 };
    case 'vortex': return { type: 'vortex', speed: 2, radius: 4 };
    case 'blob-follow': return { type: 'blob', size: 1, smoothing: 0.1 };
    case 'parallax-depth': return { type: 'none' };
    case 'tilt-3d': return { type: 'none' };
    case 'elastic': return { type: 'magnetic', strength: 0.5 };
    case 'none': return { type: 'none' };
  }
}

function generateInteractionFromBlueprint(rng: PRNG, blueprint: WorldBlueprint): GeneratedInteraction {
  return {
    cursor: mapInteractionModel(blueprint.interaction),
    hover: blueprint.interaction === 'tilt-3d'
      ? { type: 'tilt3d', amount: 15 }
      : blueprint.interaction === 'light-source'
        ? { type: 'glow', intensity: 2 }
        : { type: 'float', distance: 0.2 },
    click: blueprint.motion === 'chaotic-glitch'
      ? { type: 'glitch', intensity: 0.5, duration: 0.3 }
      : { type: 'spark', count: 20, spread: 1.5 },
    scroll: blueprint.interaction === 'parallax-depth'
      ? { type: 'parallax', layers: 5, intensity: 0.8 }
      : { type: 'dolly', amount: 1 },
    responsiveness: rng.range(0.6, 1),
    smoothing: rng.range(0.05, 0.15),
  };
}

function generatePostProcessingFromBlueprint(rng: PRNG, blueprint: WorldBlueprint): GeneratedPostProcessing {
  const presets: Record<PostFxPreset, Partial<GeneratedPostProcessing>> = {
    'cinematic-bloom': { bloomIntensity: 1.5, bloomThreshold: 0.7, chromaticAberration: 0.002, vignetteIntensity: 0.4 },
    'subtle-glow': { bloomIntensity: 0.5, bloomThreshold: 0.85, chromaticAberration: 0, vignetteIntensity: 0.2 },
    'harsh-contrast': { bloomIntensity: 0.3, bloomThreshold: 0.9, chromaticAberration: 0, vignetteIntensity: 0.6 },
    'dreamy-blur': { bloomIntensity: 2, bloomThreshold: 0.6, chromaticAberration: 0.001, vignetteIntensity: 0.3 },
    'chromatic-split': { bloomIntensity: 1, bloomThreshold: 0.8, chromaticAberration: 0.005, vignetteIntensity: 0.3 },
    'film-grain': { bloomIntensity: 0.3, bloomThreshold: 0.9, noiseIntensity: 0.08, vignetteIntensity: 0.5 },
    'scanlines': { bloomIntensity: 0.5, bloomThreshold: 0.85, scanlineIntensity: 0.2, scanlineDensity: 2 },
    'glitch-heavy': { bloomIntensity: 0.8, chromaticAberration: 0.008, glitchIntensity: 0.3, distortionAmount: 0.03 },
    'clean': { bloomIntensity: 0, chromaticAberration: 0, vignetteIntensity: 0 },
    'vintage': { bloomIntensity: 0.2, noiseIntensity: 0.06, vignetteIntensity: 0.6 },
  };

  const preset = presets[blueprint.postFx] || presets['clean'];

  return {
    bloomIntensity: (preset.bloomIntensity ?? 0) * rng.range(0.8, 1.2),
    bloomThreshold: (preset.bloomThreshold ?? 0.9) * rng.range(0.95, 1.05),
    bloomRadius: rng.range(0.5, 1),
    chromaticAberration: (preset.chromaticAberration ?? 0) * rng.range(0.8, 1.2),
    vignetteIntensity: (preset.vignetteIntensity ?? 0) * rng.range(0.8, 1.2),
    noiseIntensity: (preset.noiseIntensity ?? 0) * rng.range(0.8, 1.2),
    scanlineIntensity: preset.scanlineIntensity ?? 0,
    scanlineDensity: preset.scanlineDensity ?? 0,
    glitchIntensity: (preset.glitchIntensity ?? 0) * rng.range(0.8, 1.2),
    glitchSpeed: rng.range(0.5, 2),
    distortionAmount: (preset.distortionAmount ?? 0) * rng.range(0.8, 1.2),
  };
}

function generateContentFromBlueprint(rng: PRNG, blueprint: WorldBlueprint): GeneratedContent {
  return {
    typographyStyle: blueprint.contentStyle,
    placement: blueprint.contentStyle === 'embedded-world' ? 'center' : blueprint.contentStyle === 'floating-3d' ? 'scattered' : 'center',
    revealType: blueprint.contentStyle === 'reveal-scroll' ? 'fade' : blueprint.contentStyle === 'glitch-text' ? 'scramble' : blueprint.contentStyle === 'typewriter' ? 'typewriter' : 'wave',
    headingScale: rng.range(3.5, 5),
    bodyScale: rng.range(1, 1.25),
    fontWeight: blueprint.theme === 'harsh-contrast' ? 700 : rng.rangeInt(400, 600),
    letterSpacing: rng.range(-0.02, 0.05),
    lineHeight: rng.range(1.2, 1.6),
    textShadow: blueprint.theme === 'dark-void' || blueprint.theme === 'neon-cyber',
    textGlow: blueprint.postFx === 'cinematic-bloom' || blueprint.theme === 'neon-cyber',
  };
}

function generateTimingFromBlueprint(rng: PRNG, blueprint: WorldBlueprint): WorldTiming {
  const motionSpeeds: Record<MotionLanguage, { base: number; variation: number }> = {
    'slow-drift': { base: 0.3, variation: 0.1 },
    'gentle-pulse': { base: 0.5, variation: 0.15 },
    'energetic-bounce': { base: 1.2, variation: 0.3 },
    'smooth-flow': { base: 0.7, variation: 0.2 },
    'sharp-snap': { base: 1.5, variation: 0.2 },
    'elastic-spring': { base: 0.8, variation: 0.25 },
    'cinematic-ease': { base: 0.6, variation: 0.15 },
    'mechanical-tick': { base: 1.0, variation: 0.1 },
    'organic-breathe': { base: 0.4, variation: 0.15 },
    'chaotic-glitch': { base: 1.5, variation: 0.5 },
  };

  const motion = motionSpeeds[blueprint.motion];

  return {
    introDelay: rng.range(0.2, 0.5),
    introDuration: rng.range(1, 2),
    transitionSpeed: motion.base * rng.range(1 - motion.variation, 1 + motion.variation),
    animationSpeed: motion.base * rng.range(0.8, 1.2),
    pulseFrequency: rng.range(0.5, 2),
    breathingSpeed: rng.range(0.02, 0.08),
  };
}

function blueprintToArchetype(blueprint: WorldBlueprint): WorldArchetype {
  const matchingArchetype = WORLD_ARCHETYPES.find(a => {
    if (blueprint.shader === 'liquid-chrome' && (a.id === 'liquid-chrome' || a.id === 'mercury-ocean')) return true;
    if (blueprint.shader === 'aurora' && (a.id === 'aurora-realm' || a.id === 'nebula-dream')) return true;
    if (blueprint.shader === 'gravity-well' && (a.id === 'gravity-well' || a.id === 'black-hole')) return true;
    if (blueprint.shader === 'neural-network' && a.id === 'neural-forest') return true;
    if (blueprint.shader === 'crystal-cave' && a.id === 'crystal-cave') return true;
    return false;
  });

  return matchingArchetype || WORLD_ARCHETYPES[0]!;
}

export function generateWorldFromBlueprint(rng: PRNG, seed: string, blueprintId?: string): WorldDNA {
  let blueprint: WorldBlueprint;

  if (blueprintId) {
    const found = WORLD_BLUEPRINTS.find(b => b.id === blueprintId);
    if (!found) throw new Error(`Unknown blueprint: ${blueprintId}`);
    blueprint = found;
  } else {
    const index = rng.rangeInt(0, WORLD_BLUEPRINTS.length - 1);
    blueprint = WORLD_BLUEPRINTS[index]!;
  }

  const palette = generatePaletteFromPreset(rng, blueprint.palette, blueprint.theme);
  const archetype = blueprintToArchetype(blueprint);

  return {
    seed,
    archetype,
    environment: generateEnvironmentFromBlueprint(rng, blueprint, palette),
    camera: generateCameraFromBlueprint(rng, blueprint),
    interaction: generateInteractionFromBlueprint(rng, blueprint),
    postProcessing: generatePostProcessingFromBlueprint(rng, blueprint),
    content: generateContentFromBlueprint(rng, blueprint),
    palette,
    timing: generateTimingFromBlueprint(rng, blueprint),
  };
}

export { WORLD_BLUEPRINTS, type WorldBlueprint };
