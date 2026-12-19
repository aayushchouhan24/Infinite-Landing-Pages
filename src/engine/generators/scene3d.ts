/**
 * 3D Scene Generator
 *
 * 3D is part of the interface, not decoration.
 * Objects serve the experience.
 */

import type {
  SeedState,
  Brand,
  CreativeDirection,
  Scene3DBlueprint,
  SceneType,
  CameraConfig,
  Lighting3DConfig,
  EnvironmentConfig,
  Object3D,
  Effect3D,
  Interaction3DConfig,
  ColorPalette,
} from '../types';
import { combineSeed, createSeedState } from '../seed';

const CONCEPT_SCENES: Record<string, SceneType[]> = {
  'liquid-metal': ['abstract', 'fluid', 'product'],
  'glass-morphism': ['abstract', 'architectural', 'product'],
  'brutalist': ['geometric', 'architectural', 'abstract'],
  'neo-tokyo': ['environment', 'particle', 'abstract'],
  'organic-growth': ['organic', 'particle', 'landscape'],
  'cosmic-void': ['environment', 'particle', 'abstract'],
  'crystal-lattice': ['geometric', 'abstract', 'product'],
  'paper-craft': ['geometric', 'product', 'abstract'],
  'neon-noir': ['environment', 'abstract', 'particle'],
  'swiss-precision': ['geometric', 'product', 'abstract'],
  'retro-futurism': ['geometric', 'product', 'environment'],
  'bio-mechanical': ['organic', 'abstract', 'geometric'],
  'minimalist-zen': ['abstract', 'geometric', 'landscape'],
  'maximalist-chaos': ['particle', 'abstract', 'geometric'],
  'architectural': ['architectural', 'geometric', 'environment'],
  'editorial': ['product', 'abstract', 'geometric'],
  'cinematic': ['environment', 'landscape', 'abstract'],
  'abstract-geometric': ['geometric', 'abstract', 'particle'],
  'natural-elements': ['landscape', 'organic', 'particle'],
  'digital-glitch': ['abstract', 'particle', 'geometric'],
};

export function generateScene3D(
  seed: SeedState,
  brand: Brand,
  creative: CreativeDirection,
  palette: ColorPalette
): Scene3DBlueprint {
  const { pick } = seed;

  const conceptScenes = CONCEPT_SCENES[creative.visualConcept] || ['abstract', 'geometric'];
  const type = pick(conceptScenes);

  const camera = generateCamera(seed, type, creative);
  const lighting = generateLighting(seed, creative, palette);
  const environment = generateEnvironment(seed, creative, palette);
  const objects = generateObjects(seed, brand, creative, palette, type);
  const effects = generateEffects(seed, creative);
  const interaction = generateInteraction3D(seed, creative);

  return {
    type,
    camera,
    lighting,
    environment,
    objects,
    effects,
    interaction,
  };
}

function generateCamera(
  seed: SeedState,
  sceneType: SceneType,
  creative: CreativeDirection
): CameraConfig {
  const { pick, range, rangeInt, chance } = seed;

  const cameraPositions: Record<SceneType, [number, number, number][]> = {
    environment: [[0, 2, 10], [0, 5, 15], [-5, 3, 12]],
    product: [[0, 0, 5], [2, 1, 6], [-2, 1, 5]],
    abstract: [[0, 0, 8], [3, 2, 10], [-3, -1, 8]],
    architectural: [[0, 3, 12], [5, 4, 15], [-5, 2, 10]],
    organic: [[0, 1, 7], [2, 2, 8], [-2, 0, 6]],
    particle: [[0, 0, 10], [0, 2, 12], [3, 1, 10]],
    fluid: [[0, 0, 6], [2, 1, 7], [-2, 1, 6]],
    geometric: [[0, 0, 8], [3, 2, 10], [-3, 2, 8]],
    landscape: [[0, 5, 20], [5, 8, 25], [-5, 3, 15]],
    character: [[0, 1, 5], [2, 1, 6], [-2, 1, 5]],
    'data-viz': [[0, 3, 12], [5, 5, 15], [-5, 3, 10]],
    mixed: [[0, 2, 10], [3, 3, 12], [-3, 1, 8]],
  };

  const positions = cameraPositions[sceneType] || cameraPositions.abstract!;
  const position = pick(positions);

  const movements: CameraConfig['movement'][] = ['static', 'orbit', 'dolly', 'cinematic'];
  const conceptMovements: Record<string, CameraConfig['movement'][]> = {
    'liquid-metal': ['orbit', 'cinematic'],
    'cosmic-void': ['cinematic', 'dolly'],
    'minimalist-zen': ['static', 'dolly'],
    'hyper-dynamic': ['orbit', 'cinematic'],
    'cinematic': ['cinematic', 'dolly'],
  };

  const allowedMovements = conceptMovements[creative.visualConcept] || movements;

  return {
    type: 'perspective',
    position,
    target: [0, 0, 0],
    fov: rangeInt(35, 65),
    near: 0.1,
    far: 1000,
    movement: pick(allowedMovements),
    drift: chance(0.7) ? {
      amplitude: [range(0.1, 0.5), range(0.1, 0.3), range(0.1, 0.3)],
      speed: range(0.2, 0.8),
    } : undefined,
  };
}

function generateLighting(
  seed: SeedState,
  creative: CreativeDirection,
  palette: ColorPalette
): Lighting3DConfig {
  const { pick } = seed;

  const lightingStyles: Record<string, Partial<Lighting3DConfig>> = {
    flat: { ambient: { color: '#ffffff', intensity: 1.0 } },
    dramatic: {
      ambient: { color: '#111111', intensity: 0.2 },
      directional: { color: palette.primary, intensity: 1.5, position: [10, 10, 5] },
    },
    soft: {
      ambient: { color: '#ffffff', intensity: 0.6 },
      directional: { color: '#ffffff', intensity: 0.5, position: [5, 10, 5] },
    },
    neon: {
      ambient: { color: '#000000', intensity: 0.1 },
      point: [
        { color: palette.primary, intensity: 2, position: [-5, 2, 3] },
        { color: palette.accent, intensity: 2, position: [5, -2, 3] },
      ],
    },
    natural: {
      ambient: { color: '#f5f5dc', intensity: 0.4 },
      directional: { color: '#fffaf0', intensity: 1.0, position: [8, 15, 8] },
    },
    studio: {
      ambient: { color: '#ffffff', intensity: 0.3 },
      spot: [
        { color: '#ffffff', intensity: 1.5, position: [5, 5, 5], angle: 0.5 },
        { color: '#ffffff', intensity: 1.0, position: [-5, 5, 5], angle: 0.5 },
      ],
    },
  };

  const style = creative.lightingStrategy.style;
  const base = lightingStyles[style] || lightingStyles.soft!;

  return {
    ambient: base.ambient || { color: '#ffffff', intensity: 0.5 },
    directional: base.directional,
    point: base.point,
    spot: base.spot,
    environment: pick(['city', 'sunset', 'dawn', 'night', 'warehouse', 'forest', 'apartment', 'studio']),
  };
}

function generateEnvironment(
  seed: SeedState,
  creative: CreativeDirection,
  palette: ColorPalette
): EnvironmentConfig {
  const { pick, range, chance } = seed;

  const backgroundTypes: Record<string, EnvironmentConfig['background'][]> = {
    'liquid-metal': ['shader', 'gradient', 'color'],
    'cosmic-void': ['shader', 'scene', 'hdri'],
    'minimalist-zen': ['color', 'gradient'],
    'glass-morphism': ['gradient', 'shader', 'color'],
    'neon-noir': ['color', 'shader'],
    'cinematic': ['hdri', 'scene', 'gradient'],
  };

  const backgrounds = backgroundTypes[creative.visualConcept] || ['gradient', 'color', 'shader'];

  const config: EnvironmentConfig = {
    background: pick(backgrounds),
  };

  if (chance(0.6)) {
    config.fog = {
      type: pick(['linear', 'exp', 'exp2']),
      color: palette.background,
      density: range(0.01, 0.05),
      near: 5,
      far: 50,
    };
  }

  if (chance(0.3)) {
    config.ground = {
      type: pick(['plane', 'grid', 'reflection']),
      color: palette.muted,
    };
  }

  return config;
}

function generateObjects(
  seed: SeedState,
  _brand: Brand,
  creative: CreativeDirection,
  palette: ColorPalette,
  sceneType: SceneType
): Object3D[] {
  const { rangeInt, uuid } = seed;

  const objects: Object3D[] = [];

  const objectCount = sceneType === 'abstract' ? rangeInt(3, 8) :
                      sceneType === 'geometric' ? rangeInt(5, 12) :
                      sceneType === 'particle' ? rangeInt(1, 3) :
                      rangeInt(2, 5);

  const geometries: Object3D['geometry'][] = [
    'sphere', 'box', 'torus', 'icosahedron', 'torusKnot', 'cylinder', 'cone', 'plane'
  ];

  const sceneGeometries: Record<SceneType, Object3D['geometry'][]> = {
    abstract: ['sphere', 'torus', 'icosahedron', 'torusKnot'],
    geometric: ['box', 'cylinder', 'cone', 'icosahedron'],
    organic: ['sphere', 'torus', 'icosahedron'],
    fluid: ['sphere', 'torus', 'plane'],
    product: ['box', 'cylinder', 'sphere'],
    environment: ['box', 'plane', 'cylinder'],
    architectural: ['box', 'cylinder', 'plane'],
    particle: ['sphere', 'icosahedron'],
    landscape: ['plane', 'sphere', 'cone'],
    character: ['sphere', 'cylinder', 'box'],
    'data-viz': ['box', 'cylinder', 'sphere'],
    mixed: ['sphere', 'box', 'torus', 'icosahedron'],
  };

  const allowedGeometries = sceneGeometries[sceneType] || geometries;

  for (let i = 0; i < objectCount; i++) {
    const objectSeed = createSeedState(combineSeed(seed.seed, 'object', String(i)));
    const { pick: objPick, range: objRange, chance: objChance } = objectSeed;

    const geometry = objPick(allowedGeometries);
    const spread = sceneType === 'abstract' ? 8 : sceneType === 'geometric' ? 6 : 5;

    const position: [number, number, number] = [
      (objRange(0, 1) - 0.5) * spread,
      (objRange(0, 1) - 0.5) * spread * 0.6,
      (objRange(0, 1) - 0.5) * spread * 0.8,
    ];

    const scale = objRange(0.3, 1.5);

    const materialTypes = ['standard', 'physical', 'toon', 'shader'] as const;
    const conceptMaterials: Record<string, typeof materialTypes[number][]> = {
      'liquid-metal': ['physical', 'shader'],
      'glass-morphism': ['physical'],
      'brutalist': ['standard', 'toon'],
      'minimalist-zen': ['standard', 'physical'],
      'neo-tokyo': ['shader', 'physical'],
    };

    const allowedMaterials = conceptMaterials[creative.visualConcept] || ['standard', 'physical'];

    objChance(0.3); // unused, but kept so the seeded RNG sequence stays the same
    const color = objPick([palette.primary, palette.secondary, palette.accent, palette.foreground]);

    objects.push({
      id: uuid(),
      type: 'primitive',
      geometry,
      position,
      rotation: [objRange(0, Math.PI * 2), objRange(0, Math.PI * 2), objRange(0, Math.PI * 2)],
      scale: [scale, scale, scale],
      material: {
        type: objPick(allowedMaterials),
        color,
        metalness: creative.visualConcept.includes('metal') ? objRange(0.8, 1.0) : objRange(0.1, 0.6),
        roughness: objRange(0.1, 0.5),
        emissive: objChance(0.3) ? palette.accent : undefined,
        emissiveIntensity: objChance(0.3) ? objRange(0.1, 0.5) : undefined,
        transmission: creative.visualConcept.includes('glass') && objChance(0.5) ? objRange(0.5, 0.95) : undefined,
      },
      animation: objChance(0.8) ? {
        type: objPick(['float', 'rotate', 'orbit']),
        speed: objRange(0.3, 1.5),
        amplitude: objRange(0.1, 0.5),
        axis: [objRange(0, 1), objRange(0, 1), objRange(0, 1)],
      } : undefined,
      interaction: objChance(0.4) ? {
        hover: {
          scale: 1.1,
          emissive: palette.accent,
        },
      } : undefined,
    });
  }

  return objects;
}

function generateEffects(seed: SeedState, creative: CreativeDirection): Effect3D[] {
  const { range, chance } = seed;

  const effects: Effect3D[] = [];

  const conceptEffects: Record<string, Effect3D['type'][]> = {
    'liquid-metal': ['bloom', 'chromatic', 'vignette'],
    'glass-morphism': ['bloom', 'dof', 'vignette'],
    'cosmic-void': ['bloom', 'chromatic', 'noise', 'vignette'],
    'neon-noir': ['bloom', 'chromatic', 'noise', 'vignette'],
    'minimalist-zen': ['vignette', 'dof'],
    'cinematic': ['bloom', 'dof', 'vignette', 'chromatic'],
    'digital-glitch': ['chromatic', 'noise', 'bloom'],
  };

  const allowedEffects = conceptEffects[creative.visualConcept] || ['bloom', 'vignette'];

  if (allowedEffects.includes('bloom') && chance(0.9)) {
    effects.push({
      type: 'bloom',
      params: {
        intensity: range(0.3, 1.2),
        threshold: range(0.6, 0.9),
        radius: range(0.3, 0.8),
      },
    });
  }

  if (allowedEffects.includes('chromatic') && chance(0.5)) {
    effects.push({
      type: 'chromatic',
      params: {
        offset: range(0.001, 0.005),
      },
    });
  }

  if (allowedEffects.includes('vignette') && chance(0.7)) {
    effects.push({
      type: 'vignette',
      params: {
        darkness: range(0.3, 0.7),
        offset: range(0.2, 0.4),
      },
    });
  }

  if (allowedEffects.includes('noise') && chance(0.4)) {
    effects.push({
      type: 'noise',
      params: {
        intensity: range(0.02, 0.08),
      },
    });
  }

  if (allowedEffects.includes('dof') && chance(0.3)) {
    effects.push({
      type: 'dof',
      params: {
        focusDistance: range(5, 15),
        focalLength: range(0.02, 0.05),
        bokehScale: range(2, 6),
      },
    });
  }

  return effects;
}

function generateInteraction3D(
  seed: SeedState,
  _creative: CreativeDirection
): Interaction3DConfig {
  const { chance } = seed;


  return {
    orbitControls: chance(0.3),
    raycast: chance(0.6),
    physics: chance(0.2),
    pointerLight: chance(0.4),
  };
}
