/**
 * Scene Generator
 *
 * Creates 3D scene configurations based on experience definition.
 */

import type {
  ExperienceDefinition,
  SceneConfig,
  BackgroundConfig,
  LightingConfig,
  AtmosphereConfig,
  ObjectConfig,
  CameraConfig,
  PostProcessingConfig,
  MaterialConfig,
  MaterialLanguage,
  ColorMood,
} from './types';

export const COLOR_PALETTES: Record<ColorMood, { bg: string; primary: string; accent: string; text: string }> = {
  void: { bg: '#030303', primary: '#ffffff', accent: '#666666', text: '#ffffff' },
  monochrome: { bg: '#0a0a0a', primary: '#e0e0e0', accent: '#808080', text: '#f5f5f5' },
  neon: { bg: '#050510', primary: '#00ffff', accent: '#ff00ff', text: '#ffffff' },
  pastel: { bg: '#f5f0eb', primary: '#c4a4a4', accent: '#a4b4c4', text: '#2a2a2a' },
  earth: { bg: '#1a1510', primary: '#c4a060', accent: '#607040', text: '#f0e8d8' },
  acid: { bg: '#0a0a0a', primary: '#ccff00', accent: '#ff3366', text: '#ffffff' },
  gradient: { bg: '#0f0f1a', primary: '#6366f1', accent: '#ec4899', text: '#ffffff' },
  holographic: { bg: '#0a0510', primary: '#a855f7', accent: '#06b6d4', text: '#ffffff' },
};

interface MaterialBase {
  type: MaterialConfig['type'];
  metalness: number;
  roughness: number;
  transmission?: number;
}

const MATERIAL_BASES: Record<MaterialLanguage, MaterialBase> = {
  'liquid-metal': { type: 'physical', metalness: 1, roughness: 0.1 },
  glass: { type: 'physical', metalness: 0, roughness: 0, transmission: 0.9 },
  organic: { type: 'standard', metalness: 0.1, roughness: 0.8 },
  paper: { type: 'standard', metalness: 0, roughness: 0.95 },
  crystal: { type: 'physical', metalness: 0.2, roughness: 0.05, transmission: 0.7 },
  digital: { type: 'standard', metalness: 0.3, roughness: 0.5 },
  vapor: { type: 'standard', metalness: 0, roughness: 0.8 },
  stone: { type: 'standard', metalness: 0, roughness: 0.9 },
  neon: { type: 'standard', metalness: 0.5, roughness: 0.3 },
  fabric: { type: 'standard', metalness: 0, roughness: 0.85 },
};

function mat(base: MaterialBase, color: string): MaterialConfig {
  return {
    type: base.type,
    color,
    metalness: base.metalness,
    roughness: base.roughness,
    transmission: base.transmission,
  };
}

export function generateScene(
  definition: ExperienceDefinition,
  rng: () => number
): SceneConfig {
  const palette = COLOR_PALETTES[definition.colorMood];
  const materialBase = MATERIAL_BASES[definition.material];

  return {
    background: generateBackground(definition, palette, rng),
    lighting: generateLighting(definition, palette, rng),
    atmosphere: generateAtmosphere(definition, palette, rng),
    objects: generateObjects(definition, palette, materialBase, rng),
    camera: generateCamera(definition, rng),
    postProcessing: generatePostProcessing(definition, rng),
  };
}

function generateBackground(
  definition: ExperienceDefinition,
  palette: typeof COLOR_PALETTES['void'],
  rng: () => number
): BackgroundConfig {
  if (definition.rendering === 'webgl-primary') {
    return {
      type: 'shader',
      value: {
        name: 'gradient-noise',
        uniforms: { color1: palette.bg, color2: palette.primary, speed: 0.1 + rng() * 0.3 },
      },
    };
  }
  return { type: 'color', value: palette.bg };
}

function generateLighting(
  definition: ExperienceDefinition,
  palette: typeof COLOR_PALETTES['void'],
  rng: () => number
): LightingConfig {
  return {
    ambient: { color: palette.bg, intensity: definition.colorMood === 'void' ? 0.05 : 0.2 },
    lights: [
      { type: 'directional', color: palette.primary, intensity: 0.8 + rng() * 0.4, position: [5 + rng() * 5, 8, 5] },
      { type: 'point', color: palette.accent, intensity: 0.3 + rng() * 0.3, position: [-3, 2, 3] },
    ],
    environment: definition.material === 'liquid-metal' || definition.material === 'glass' ? 'city' : undefined,
  };
}

function generateAtmosphere(
  definition: ExperienceDefinition,
  palette: typeof COLOR_PALETTES['void'],
  rng: () => number
): AtmosphereConfig {
  const config: AtmosphereConfig = {};

  if (['cinematic', 'environment', 'portal'].includes(definition.archetype)) {
    config.fog = { color: palette.bg, near: 5 + rng() * 10, far: 30 + rng() * 50 };
  }

  if (['installation', 'playground'].includes(definition.archetype) || definition.material === 'vapor') {
    config.particles = {
      count: 500 + Math.floor(rng() * 2000),
      size: 0.01 + rng() * 0.03,
      color: palette.primary,
      opacity: 0.3 + rng() * 0.4,
      speed: 0.1 + rng() * 0.2,
      spread: [20, 15, 20],
    };
  }

  return config;
}

function generateObjects(
  definition: ExperienceDefinition,
  palette: typeof COLOR_PALETTES['void'],
  materialBase: MaterialBase,
  rng: () => number
): ObjectConfig[] {
  switch (definition.archetype) {
    case 'cinematic':
      return generateCinematicObjects(palette, materialBase, rng);
    case 'environment':
      return generateEnvironmentObjects(palette, materialBase, rng);
    case 'installation':
      return generateInstallationObjects(palette, materialBase, rng);
    case 'playground':
      return generatePlaygroundObjects(palette, materialBase, rng);
    default:
      return generateDefaultObjects(palette, materialBase, rng);
  }
}

function generateCinematicObjects(
  palette: typeof COLOR_PALETTES['void'],
  materialBase: MaterialBase,
  rng: () => number
): ObjectConfig[] {
  const objects: ObjectConfig[] = [];
  const geometries = ['torusKnot', 'icosahedron', 'torus', 'sphere'];

  objects.push({
    id: 'hero',
    type: 'geometry',
    geometry: geometries[Math.floor(rng() * geometries.length)],
    position: [0, 0, -10],
    rotation: [rng() * Math.PI, rng() * Math.PI, 0],
    scale: [3 + rng() * 2, 3 + rng() * 2, 3 + rng() * 2],
    material: mat(materialBase, palette.primary),
    animation: { type: 'rotate', params: { speed: 0.1 + rng() * 0.2, axis: rng() > 0.5 ? 1 : 0 } },
  });

  for (let i = 0; i < 3; i++) {
    objects.push({
      id: `accent-${i}`,
      type: 'geometry',
      geometry: geometries[Math.floor(rng() * geometries.length)],
      position: [(rng() - 0.5) * 30, (rng() - 0.5) * 20, -20 - rng() * 30],
      rotation: [rng() * Math.PI * 2, rng() * Math.PI * 2, rng() * Math.PI * 2],
      scale: [1 + rng(), 1 + rng(), 1 + rng()],
      material: mat(materialBase, rng() > 0.5 ? palette.accent : palette.primary),
      animation: { type: 'float', params: { amplitude: 0.5 + rng(), speed: 0.2 + rng() * 0.3 } },
    });
  }

  return objects;
}

function generateEnvironmentObjects(
  palette: typeof COLOR_PALETTES['void'],
  materialBase: MaterialBase,
  rng: () => number
): ObjectConfig[] {
  const objects: ObjectConfig[] = [];
  const count = 10 + Math.floor(rng() * 20);
  const geometries = ['box', 'cylinder', 'sphere', 'cone'];

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const radius = 5 + rng() * 15;

    objects.push({
      id: `env-${i}`,
      type: 'geometry',
      geometry: geometries[Math.floor(rng() * geometries.length)],
      position: [Math.cos(angle) * radius, (rng() - 0.5) * 10, Math.sin(angle) * radius],
      rotation: [rng() * Math.PI, rng() * Math.PI, rng() * Math.PI],
      scale: [0.5 + rng() * 2, 0.5 + rng() * 3, 0.5 + rng() * 2],
      material: mat(materialBase, rng() > 0.7 ? palette.accent : palette.primary),
      interaction: { hover: { scale: 1.1, emissive: palette.accent } },
    });
  }

  return objects;
}

function generateInstallationObjects(
  palette: typeof COLOR_PALETTES['void'],
  materialBase: MaterialBase,
  rng: () => number
): ObjectConfig[] {
  return [{
    id: 'installation',
    type: 'geometry',
    geometry: rng() > 0.5 ? 'torusKnot' : 'icosahedron',
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: [4, 4, 4],
    material: mat(materialBase, palette.primary),
    animation: { type: 'morph', params: { speed: 0.3, intensity: 0.5 } },
    interaction: { hover: { scale: 1.05 }, drag: true },
  }];
}

function generatePlaygroundObjects(
  palette: typeof COLOR_PALETTES['void'],
  materialBase: MaterialBase,
  rng: () => number
): ObjectConfig[] {
  const objects: ObjectConfig[] = [];
  const count = 20 + Math.floor(rng() * 30);
  const geometries = ['sphere', 'box', 'icosahedron'];

  for (let i = 0; i < count; i++) {
    objects.push({
      id: `play-${i}`,
      type: 'geometry',
      geometry: geometries[Math.floor(rng() * geometries.length)],
      position: [(rng() - 0.5) * 20, (rng() - 0.5) * 15, (rng() - 0.5) * 20],
      rotation: [rng() * Math.PI * 2, rng() * Math.PI * 2, rng() * Math.PI * 2],
      scale: [0.3 + rng() * 0.7, 0.3 + rng() * 0.7, 0.3 + rng() * 0.7],
      material: mat(materialBase, rng() > 0.6 ? palette.accent : palette.primary),
      interaction: { hover: { scale: 1.2 }, drag: true },
    });
  }

  return objects;
}

function generateDefaultObjects(
  palette: typeof COLOR_PALETTES['void'],
  materialBase: MaterialBase,
  rng: () => number
): ObjectConfig[] {
  const objects: ObjectConfig[] = [];
  const geometries = ['sphere', 'box', 'torus'];

  for (let i = 0; i < 5; i++) {
    objects.push({
      id: `obj-${i}`,
      type: 'geometry',
      geometry: geometries[Math.floor(rng() * geometries.length)],
      position: [(rng() - 0.5) * 10, (rng() - 0.5) * 8, (rng() - 0.5) * 10 - 5],
      rotation: [rng() * Math.PI, rng() * Math.PI, 0],
      scale: [0.5 + rng(), 0.5 + rng(), 0.5 + rng()],
      material: mat(materialBase, rng() > 0.5 ? palette.primary : palette.accent),
      animation: { type: 'float', params: { amplitude: 0.2 + rng() * 0.3, speed: 0.3 + rng() * 0.4 } },
    });
  }

  return objects;
}

function generateCamera(
  definition: ExperienceDefinition,
  rng: () => number
): CameraConfig {
  const positions: Record<string, [number, number, number]> = {
    cinematic: [0, 0, 15],
    environment: [0, 2, 10],
    installation: [0, 0, 8],
    editorial: [0, 0, 10],
    interface: [0, 0, 10],
    narrative: [0, 0, 12],
    playground: [0, 5, 15],
    portal: [0, 0, 10],
    infinite: [0, 0, 10],
    performance: [0, 0, 12],
  };

  return {
    position: positions[definition.archetype] || [0, 0, 10],
    target: [0, 0, 0],
    fov: 50 + rng() * 20,
    movement: {
      type: definition.camera,
      speed: 0.5 + rng() * 0.5,
      damping: 0.05 + rng() * 0.1,
    },
  };
}

function generatePostProcessing(
  definition: ExperienceDefinition,
  rng: () => number
): PostProcessingConfig {
  const config: PostProcessingConfig = {};

  if (['neon', 'holographic'].includes(definition.colorMood) || definition.material === 'neon') {
    config.bloom = { intensity: 0.5 + rng() * 0.5, threshold: 0.6, radius: 0.4 };
  }

  if (definition.material === 'digital' || definition.colorMood === 'acid') {
    config.chromaticAberration = { offset: 0.002 + rng() * 0.003 };
  }

  if (['cinematic', 'narrative', 'performance'].includes(definition.archetype)) {
    config.vignette = { darkness: 0.3 + rng() * 0.4, offset: 0.25 };
  }

  if (rng() > 0.6) {
    config.noise = { intensity: 0.02 + rng() * 0.03 };
  }

  return config;
}
