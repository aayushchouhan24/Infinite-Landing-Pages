/**
 * World Archetypes — The soul of each experience.
 *
 * Each archetype defines a complete visual universe with its own
 * physics, materials, interactions, and atmosphere.
 */

export interface WorldArchetype {
  readonly id: string;
  readonly name: string;
  readonly category: WorldCategory;

  readonly environment: EnvironmentConfig;
  readonly camera: CameraConfig;
  readonly interaction: InteractionConfig;
  readonly postProcessing: PostProcessingConfig;
  readonly content: ContentConfig;
  readonly signature: SignatureEffect;
}

export type WorldCategory =
  | 'liquid'      // Chrome, mercury, water, ether
  | 'cosmic'      // Space, galaxies, nebulae, black holes
  | 'organic'     // Growth, nature, biology, fractals
  | 'geometric'   // Crystals, polyhedra, tessellations
  | 'atmospheric' // Fog, aurora, clouds, volumetrics
  | 'digital'     // Glitch, matrix, circuits, data
  | 'material'    // Glass, metal, fabric, paper
  | 'surreal';    // Dreams, impossible spaces, optical illusions

export interface EnvironmentConfig {
  readonly fogType: 'none' | 'linear' | 'exponential' | 'volumetric';
  readonly fogDensity: number;
  readonly fogColor: string;
  readonly ambientIntensity: number;
  readonly skyType: 'solid' | 'gradient' | 'procedural' | 'hdri';
  readonly groundReflection: boolean;
  readonly particleSystem: ParticleSystemConfig | null;
}

export interface ParticleSystemConfig {
  readonly type: 'dust' | 'stars' | 'bubbles' | 'sparks' | 'snow' | 'fireflies' | 'data';
  readonly count: number;
  readonly size: [number, number];
  readonly speed: number;
  readonly spread: number;
  readonly reactToCursor: boolean;
}

export interface CameraConfig {
  readonly type: 'static' | 'orbit' | 'fly' | 'dolly' | 'cinematic';
  readonly fov: number;
  readonly driftSpeed: number;
  readonly driftAmount: number;
  readonly scrollBehavior: 'parallax' | 'dolly' | 'rotate' | 'morph' | 'none';
  readonly depthOfField: boolean;
  readonly dofFocusDistance: number;
  readonly dofBokehScale: number;
}

export interface InteractionConfig {
  readonly cursorEffect: CursorEffect;
  readonly hoverBehavior: HoverBehavior;
  readonly clickEffect: ClickEffect;
  readonly scrollTransform: ScrollTransform;
}

export type CursorEffect =
  | { type: 'none' }
  | { type: 'gravity'; strength: number; radius: number }
  | { type: 'repel'; strength: number; radius: number }
  | { type: 'ripple'; amplitude: number; frequency: number }
  | { type: 'distort'; amount: number }
  | { type: 'light'; intensity: number; color: string }
  | { type: 'trail'; length: number; decay: number }
  | { type: 'magnetic'; strength: number }
  | { type: 'vortex'; speed: number; radius: number }
  | { type: 'blob'; size: number; smoothing: number };

export type HoverBehavior =
  | { type: 'none' }
  | { type: 'glow'; intensity: number }
  | { type: 'float'; distance: number }
  | { type: 'tilt3d'; amount: number }
  | { type: 'morph'; target: string }
  | { type: 'reveal'; direction: 'up' | 'down' | 'left' | 'right' };

export type ClickEffect =
  | { type: 'none' }
  | { type: 'spark'; count: number; spread: number }
  | { type: 'shockwave'; radius: number; speed: number }
  | { type: 'portal'; duration: number }
  | { type: 'glitch'; intensity: number; duration: number };

export type ScrollTransform =
  | { type: 'none' }
  | { type: 'parallax'; layers: number; intensity: number }
  | { type: 'morph'; stages: number }
  | { type: 'reveal'; direction: 'vertical' | 'horizontal' }
  | { type: 'zoom'; amount: number }
  | { type: 'rotate'; axis: 'x' | 'y' | 'z'; amount: number }
  | { type: 'dolly'; amount: number };

export interface PostProcessingConfig {
  readonly bloom: { enabled: boolean; intensity: number; threshold: number };
  readonly chromaticAberration: { enabled: boolean; offset: number };
  readonly vignette: { enabled: boolean; darkness: number };
  readonly noise: { enabled: boolean; opacity: number };
  readonly scanlines: { enabled: boolean; density: number };
  readonly glitch: { enabled: boolean; intensity: number };
  readonly distortion: { enabled: boolean; amount: number };
}

export interface ContentConfig {
  readonly typographyStyle: 'floating' | 'embedded' | 'morphing' | 'particle' | 'liquid';
  readonly contentPlacement: 'center' | 'orbital' | 'scattered' | 'layered' | 'path';
  readonly revealAnimation: 'fade' | 'typewriter' | 'scramble' | 'wave' | 'explosion';
  readonly interactiveElements: boolean;
}

export interface SignatureEffect {
  readonly name: string;
  readonly description: string;
  readonly shaderKey: string;
}

export const WORLD_ARCHETYPES: readonly WorldArchetype[] = [
  // === LIQUID WORLDS ===
  {
    id: 'liquid-chrome',
    name: 'Liquid Chrome',
    category: 'liquid',
    environment: {
      fogType: 'none',
      fogDensity: 0,
      fogColor: '#000000',
      ambientIntensity: 0.3,
      skyType: 'gradient',
      groundReflection: true,
      particleSystem: null,
    },
    camera: {
      type: 'orbit',
      fov: 50,
      driftSpeed: 0.1,
      driftAmount: 0.5,
      scrollBehavior: 'dolly',
      depthOfField: true,
      dofFocusDistance: 5,
      dofBokehScale: 2,
    },
    interaction: {
      cursorEffect: { type: 'distort', amount: 0.3 },
      hoverBehavior: { type: 'glow', intensity: 1.5 },
      clickEffect: { type: 'shockwave', radius: 2, speed: 1 },
      scrollTransform: { type: 'morph', stages: 3 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 1.2, threshold: 0.8 },
      chromaticAberration: { enabled: true, offset: 0.002 },
      vignette: { enabled: true, darkness: 0.4 },
      noise: { enabled: false, opacity: 0 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: true, amount: 0.02 },
    },
    content: {
      typographyStyle: 'liquid',
      contentPlacement: 'center',
      revealAnimation: 'wave',
      interactiveElements: true,
    },
    signature: {
      name: 'Chrome Refraction',
      description: 'Real-time raymarched chrome with environment mapping',
      shaderKey: 'liquidChrome',
    },
  },

  {
    id: 'mercury-ocean',
    name: 'Mercury Ocean',
    category: 'liquid',
    environment: {
      fogType: 'exponential',
      fogDensity: 0.02,
      fogColor: '#0a0a0a',
      ambientIntensity: 0.2,
      skyType: 'procedural',
      groundReflection: true,
      particleSystem: { type: 'dust', count: 500, size: [0.01, 0.03], speed: 0.2, spread: 20, reactToCursor: true },
    },
    camera: {
      type: 'fly',
      fov: 60,
      driftSpeed: 0.05,
      driftAmount: 1,
      scrollBehavior: 'parallax',
      depthOfField: true,
      dofFocusDistance: 8,
      dofBokehScale: 3,
    },
    interaction: {
      cursorEffect: { type: 'ripple', amplitude: 0.5, frequency: 2 },
      hoverBehavior: { type: 'float', distance: 0.3 },
      clickEffect: { type: 'shockwave', radius: 5, speed: 2 },
      scrollTransform: { type: 'parallax', layers: 5, intensity: 0.8 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 0.8, threshold: 0.9 },
      chromaticAberration: { enabled: true, offset: 0.003 },
      vignette: { enabled: true, darkness: 0.6 },
      noise: { enabled: true, opacity: 0.05 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'floating',
      contentPlacement: 'layered',
      revealAnimation: 'wave',
      interactiveElements: true,
    },
    signature: {
      name: 'Fluid Dynamics',
      description: 'Cursor creates waves across infinite liquid surface',
      shaderKey: 'mercuryOcean',
    },
  },

  // === COSMIC WORLDS ===
  {
    id: 'gravity-well',
    name: 'Gravity Well',
    category: 'cosmic',
    environment: {
      fogType: 'volumetric',
      fogDensity: 0.01,
      fogColor: '#0f0020',
      ambientIntensity: 0.1,
      skyType: 'procedural',
      groundReflection: false,
      particleSystem: { type: 'stars', count: 2000, size: [0.005, 0.02], speed: 0.5, spread: 50, reactToCursor: true },
    },
    camera: {
      type: 'cinematic',
      fov: 75,
      driftSpeed: 0.02,
      driftAmount: 2,
      scrollBehavior: 'rotate',
      depthOfField: true,
      dofFocusDistance: 10,
      dofBokehScale: 4,
    },
    interaction: {
      cursorEffect: { type: 'gravity', strength: 2, radius: 3 },
      hoverBehavior: { type: 'tilt3d', amount: 15 },
      clickEffect: { type: 'portal', duration: 1.5 },
      scrollTransform: { type: 'rotate', axis: 'y', amount: 180 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 2, threshold: 0.6 },
      chromaticAberration: { enabled: true, offset: 0.005 },
      vignette: { enabled: true, darkness: 0.8 },
      noise: { enabled: true, opacity: 0.03 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: true, amount: 0.05 },
    },
    content: {
      typographyStyle: 'morphing',
      contentPlacement: 'orbital',
      revealAnimation: 'explosion',
      interactiveElements: true,
    },
    signature: {
      name: 'Spacetime Distortion',
      description: 'UI elements orbit and bend around gravitational center',
      shaderKey: 'gravityWell',
    },
  },

  {
    id: 'nebula-dream',
    name: 'Nebula Dream',
    category: 'cosmic',
    environment: {
      fogType: 'volumetric',
      fogDensity: 0.005,
      fogColor: '#1a0030',
      ambientIntensity: 0.15,
      skyType: 'procedural',
      groundReflection: false,
      particleSystem: { type: 'fireflies', count: 800, size: [0.02, 0.05], speed: 0.3, spread: 30, reactToCursor: false },
    },
    camera: {
      type: 'fly',
      fov: 65,
      driftSpeed: 0.03,
      driftAmount: 3,
      scrollBehavior: 'dolly',
      depthOfField: true,
      dofFocusDistance: 12,
      dofBokehScale: 5,
    },
    interaction: {
      cursorEffect: { type: 'light', intensity: 2, color: '#ff00ff' },
      hoverBehavior: { type: 'glow', intensity: 2 },
      clickEffect: { type: 'spark', count: 50, spread: 2 },
      scrollTransform: { type: 'dolly', amount: 2 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 2.5, threshold: 0.5 },
      chromaticAberration: { enabled: true, offset: 0.004 },
      vignette: { enabled: true, darkness: 0.5 },
      noise: { enabled: true, opacity: 0.04 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'floating',
      contentPlacement: 'scattered',
      revealAnimation: 'fade',
      interactiveElements: true,
    },
    signature: {
      name: 'Cosmic Glow',
      description: 'Ethereal nebula clouds with cursor as light source',
      shaderKey: 'nebulaDream',
    },
  },

  {
    id: 'black-hole',
    name: 'Event Horizon',
    category: 'cosmic',
    environment: {
      fogType: 'none',
      fogDensity: 0,
      fogColor: '#000000',
      ambientIntensity: 0.05,
      skyType: 'procedural',
      groundReflection: false,
      particleSystem: { type: 'data', count: 3000, size: [0.01, 0.02], speed: 2, spread: 40, reactToCursor: true },
    },
    camera: {
      type: 'static',
      fov: 90,
      driftSpeed: 0,
      driftAmount: 0,
      scrollBehavior: 'morph',
      depthOfField: false,
      dofFocusDistance: 0,
      dofBokehScale: 0,
    },
    interaction: {
      cursorEffect: { type: 'vortex', speed: 3, radius: 5 },
      hoverBehavior: { type: 'morph', target: 'distort' },
      clickEffect: { type: 'glitch', intensity: 0.8, duration: 0.5 },
      scrollTransform: { type: 'morph', stages: 5 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 1.5, threshold: 0.7 },
      chromaticAberration: { enabled: true, offset: 0.01 },
      vignette: { enabled: true, darkness: 0.9 },
      noise: { enabled: true, opacity: 0.02 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: true, intensity: 0.1 },
      distortion: { enabled: true, amount: 0.1 },
    },
    content: {
      typographyStyle: 'morphing',
      contentPlacement: 'center',
      revealAnimation: 'scramble',
      interactiveElements: true,
    },
    signature: {
      name: 'Gravitational Lensing',
      description: 'All content warps around central singularity',
      shaderKey: 'blackHole',
    },
  },

  // === ORGANIC WORLDS ===
  {
    id: 'neural-forest',
    name: 'Neural Forest',
    category: 'organic',
    environment: {
      fogType: 'volumetric',
      fogDensity: 0.015,
      fogColor: '#001a0a',
      ambientIntensity: 0.2,
      skyType: 'gradient',
      groundReflection: false,
      particleSystem: { type: 'fireflies', count: 400, size: [0.02, 0.04], speed: 0.4, spread: 25, reactToCursor: true },
    },
    camera: {
      type: 'fly',
      fov: 55,
      driftSpeed: 0.04,
      driftAmount: 1.5,
      scrollBehavior: 'parallax',
      depthOfField: true,
      dofFocusDistance: 6,
      dofBokehScale: 3,
    },
    interaction: {
      cursorEffect: { type: 'light', intensity: 1.5, color: '#00ff88' },
      hoverBehavior: { type: 'glow', intensity: 1.2 },
      clickEffect: { type: 'spark', count: 30, spread: 1.5 },
      scrollTransform: { type: 'parallax', layers: 7, intensity: 1 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 1, threshold: 0.75 },
      chromaticAberration: { enabled: false, offset: 0 },
      vignette: { enabled: true, darkness: 0.5 },
      noise: { enabled: true, opacity: 0.03 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'embedded',
      contentPlacement: 'path',
      revealAnimation: 'typewriter',
      interactiveElements: true,
    },
    signature: {
      name: 'Bioluminescence',
      description: 'Living network of glowing synaptic connections',
      shaderKey: 'neuralForest',
    },
  },

  {
    id: 'fractal-growth',
    name: 'Fractal Growth',
    category: 'organic',
    environment: {
      fogType: 'exponential',
      fogDensity: 0.01,
      fogColor: '#0a0a15',
      ambientIntensity: 0.25,
      skyType: 'solid',
      groundReflection: false,
      particleSystem: { type: 'dust', count: 300, size: [0.01, 0.02], speed: 0.1, spread: 15, reactToCursor: false },
    },
    camera: {
      type: 'dolly',
      fov: 60,
      driftSpeed: 0.02,
      driftAmount: 0.8,
      scrollBehavior: 'dolly',
      depthOfField: true,
      dofFocusDistance: 4,
      dofBokehScale: 2,
    },
    interaction: {
      cursorEffect: { type: 'magnetic', strength: 1.5 },
      hoverBehavior: { type: 'float', distance: 0.2 },
      clickEffect: { type: 'spark', count: 20, spread: 1 },
      scrollTransform: { type: 'dolly', amount: 3 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 0.8, threshold: 0.85 },
      chromaticAberration: { enabled: true, offset: 0.001 },
      vignette: { enabled: true, darkness: 0.3 },
      noise: { enabled: false, opacity: 0 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'morphing',
      contentPlacement: 'center',
      revealAnimation: 'wave',
      interactiveElements: true,
    },
    signature: {
      name: 'Infinite Recursion',
      description: 'Zoom into forever-growing fractal structures',
      shaderKey: 'fractalGrowth',
    },
  },

  // === GEOMETRIC WORLDS ===
  {
    id: 'crystal-cave',
    name: 'Crystal Cave',
    category: 'geometric',
    environment: {
      fogType: 'volumetric',
      fogDensity: 0.02,
      fogColor: '#0a0020',
      ambientIntensity: 0.15,
      skyType: 'solid',
      groundReflection: true,
      particleSystem: { type: 'dust', count: 200, size: [0.01, 0.02], speed: 0.05, spread: 10, reactToCursor: true },
    },
    camera: {
      type: 'orbit',
      fov: 45,
      driftSpeed: 0.03,
      driftAmount: 0.5,
      scrollBehavior: 'dolly',
      depthOfField: true,
      dofFocusDistance: 5,
      dofBokehScale: 4,
    },
    interaction: {
      cursorEffect: { type: 'light', intensity: 3, color: '#ffffff' },
      hoverBehavior: { type: 'glow', intensity: 2 },
      clickEffect: { type: 'spark', count: 40, spread: 2 },
      scrollTransform: { type: 'dolly', amount: 1 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 1.5, threshold: 0.7 },
      chromaticAberration: { enabled: true, offset: 0.003 },
      vignette: { enabled: true, darkness: 0.6 },
      noise: { enabled: false, opacity: 0 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'embedded',
      contentPlacement: 'layered',
      revealAnimation: 'fade',
      interactiveElements: true,
    },
    signature: {
      name: 'Prismatic Light',
      description: 'Crystal formations refract cursor light into rainbows',
      shaderKey: 'crystalCave',
    },
  },

  {
    id: 'infinite-cubes',
    name: 'Infinite Cubes',
    category: 'geometric',
    environment: {
      fogType: 'linear',
      fogDensity: 0.03,
      fogColor: '#000000',
      ambientIntensity: 0.3,
      skyType: 'solid',
      groundReflection: false,
      particleSystem: null,
    },
    camera: {
      type: 'fly',
      fov: 70,
      driftSpeed: 0.05,
      driftAmount: 2,
      scrollBehavior: 'rotate',
      depthOfField: false,
      dofFocusDistance: 0,
      dofBokehScale: 0,
    },
    interaction: {
      cursorEffect: { type: 'repel', strength: 2, radius: 3 },
      hoverBehavior: { type: 'tilt3d', amount: 20 },
      clickEffect: { type: 'shockwave', radius: 4, speed: 3 },
      scrollTransform: { type: 'rotate', axis: 'x', amount: 360 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 0.6, threshold: 0.9 },
      chromaticAberration: { enabled: false, offset: 0 },
      vignette: { enabled: true, darkness: 0.4 },
      noise: { enabled: false, opacity: 0 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'floating',
      contentPlacement: 'scattered',
      revealAnimation: 'explosion',
      interactiveElements: true,
    },
    signature: {
      name: 'Tessellation Field',
      description: 'Infinite grid of interactive cubes responding to presence',
      shaderKey: 'infiniteCubes',
    },
  },

  // === ATMOSPHERIC WORLDS ===
  {
    id: 'aurora-realm',
    name: 'Aurora Realm',
    category: 'atmospheric',
    environment: {
      fogType: 'volumetric',
      fogDensity: 0.008,
      fogColor: '#001020',
      ambientIntensity: 0.2,
      skyType: 'procedural',
      groundReflection: true,
      particleSystem: { type: 'snow', count: 600, size: [0.01, 0.03], speed: 0.3, spread: 30, reactToCursor: false },
    },
    camera: {
      type: 'cinematic',
      fov: 55,
      driftSpeed: 0.02,
      driftAmount: 1,
      scrollBehavior: 'parallax',
      depthOfField: true,
      dofFocusDistance: 10,
      dofBokehScale: 3,
    },
    interaction: {
      cursorEffect: { type: 'trail', length: 20, decay: 0.9 },
      hoverBehavior: { type: 'glow', intensity: 1.5 },
      clickEffect: { type: 'spark', count: 25, spread: 1.5 },
      scrollTransform: { type: 'parallax', layers: 4, intensity: 0.6 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 2, threshold: 0.6 },
      chromaticAberration: { enabled: true, offset: 0.002 },
      vignette: { enabled: true, darkness: 0.4 },
      noise: { enabled: true, opacity: 0.02 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'floating',
      contentPlacement: 'layered',
      revealAnimation: 'fade',
      interactiveElements: true,
    },
    signature: {
      name: 'Dancing Lights',
      description: 'Reactive aurora borealis that follows interaction',
      shaderKey: 'auroraRealm',
    },
  },

  {
    id: 'volumetric-fog',
    name: 'Volumetric Dreams',
    category: 'atmospheric',
    environment: {
      fogType: 'volumetric',
      fogDensity: 0.04,
      fogColor: '#101020',
      ambientIntensity: 0.1,
      skyType: 'gradient',
      groundReflection: false,
      particleSystem: { type: 'dust', count: 400, size: [0.02, 0.05], speed: 0.15, spread: 20, reactToCursor: true },
    },
    camera: {
      type: 'fly',
      fov: 50,
      driftSpeed: 0.01,
      driftAmount: 0.5,
      scrollBehavior: 'dolly',
      depthOfField: true,
      dofFocusDistance: 8,
      dofBokehScale: 5,
    },
    interaction: {
      cursorEffect: { type: 'light', intensity: 4, color: '#ffaa00' },
      hoverBehavior: { type: 'reveal', direction: 'up' },
      clickEffect: { type: 'shockwave', radius: 3, speed: 1 },
      scrollTransform: { type: 'reveal', direction: 'vertical' },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 1, threshold: 0.8 },
      chromaticAberration: { enabled: false, offset: 0 },
      vignette: { enabled: true, darkness: 0.7 },
      noise: { enabled: true, opacity: 0.04 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'embedded',
      contentPlacement: 'path',
      revealAnimation: 'fade',
      interactiveElements: true,
    },
    signature: {
      name: 'Light Shafts',
      description: 'Cursor casts volumetric light through dense fog',
      shaderKey: 'volumetricFog',
    },
  },

  // === DIGITAL WORLDS ===
  {
    id: 'matrix-rain',
    name: 'Matrix Rain',
    category: 'digital',
    environment: {
      fogType: 'none',
      fogDensity: 0,
      fogColor: '#000000',
      ambientIntensity: 0.4,
      skyType: 'solid',
      groundReflection: true,
      particleSystem: { type: 'data', count: 5000, size: [0.01, 0.015], speed: 3, spread: 40, reactToCursor: false },
    },
    camera: {
      type: 'static',
      fov: 60,
      driftSpeed: 0,
      driftAmount: 0,
      scrollBehavior: 'none',
      depthOfField: true,
      dofFocusDistance: 5,
      dofBokehScale: 2,
    },
    interaction: {
      cursorEffect: { type: 'ripple', amplitude: 0.3, frequency: 4 },
      hoverBehavior: { type: 'glow', intensity: 2 },
      clickEffect: { type: 'glitch', intensity: 0.5, duration: 0.3 },
      scrollTransform: { type: 'none' },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 1.2, threshold: 0.8 },
      chromaticAberration: { enabled: true, offset: 0.002 },
      vignette: { enabled: true, darkness: 0.5 },
      noise: { enabled: true, opacity: 0.03 },
      scanlines: { enabled: true, density: 1.5 },
      glitch: { enabled: true, intensity: 0.05 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'particle',
      contentPlacement: 'center',
      revealAnimation: 'scramble',
      interactiveElements: true,
    },
    signature: {
      name: 'Code Rain',
      description: 'Falling characters part around cursor',
      shaderKey: 'matrixRain',
    },
  },

  {
    id: 'glitch-dimension',
    name: 'Glitch Dimension',
    category: 'digital',
    environment: {
      fogType: 'none',
      fogDensity: 0,
      fogColor: '#000000',
      ambientIntensity: 0.5,
      skyType: 'solid',
      groundReflection: false,
      particleSystem: null,
    },
    camera: {
      type: 'static',
      fov: 65,
      driftSpeed: 0,
      driftAmount: 0,
      scrollBehavior: 'morph',
      depthOfField: false,
      dofFocusDistance: 0,
      dofBokehScale: 0,
    },
    interaction: {
      cursorEffect: { type: 'distort', amount: 0.5 },
      hoverBehavior: { type: 'morph', target: 'glitch' },
      clickEffect: { type: 'glitch', intensity: 1, duration: 0.5 },
      scrollTransform: { type: 'morph', stages: 4 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 0.8, threshold: 0.85 },
      chromaticAberration: { enabled: true, offset: 0.008 },
      vignette: { enabled: true, darkness: 0.3 },
      noise: { enabled: true, opacity: 0.05 },
      scanlines: { enabled: true, density: 2 },
      glitch: { enabled: true, intensity: 0.2 },
      distortion: { enabled: true, amount: 0.03 },
    },
    content: {
      typographyStyle: 'morphing',
      contentPlacement: 'center',
      revealAnimation: 'scramble',
      interactiveElements: true,
    },
    signature: {
      name: 'Reality Tear',
      description: 'Screen tears and reconstructs based on interaction',
      shaderKey: 'glitchDimension',
    },
  },

  // === MATERIAL WORLDS ===
  {
    id: 'glass-architecture',
    name: 'Glass Architecture',
    category: 'material',
    environment: {
      fogType: 'linear',
      fogDensity: 0.01,
      fogColor: '#f0f5ff',
      ambientIntensity: 0.6,
      skyType: 'gradient',
      groundReflection: true,
      particleSystem: { type: 'dust', count: 100, size: [0.01, 0.02], speed: 0.05, spread: 10, reactToCursor: false },
    },
    camera: {
      type: 'orbit',
      fov: 40,
      driftSpeed: 0.02,
      driftAmount: 0.3,
      scrollBehavior: 'dolly',
      depthOfField: true,
      dofFocusDistance: 6,
      dofBokehScale: 3,
    },
    interaction: {
      cursorEffect: { type: 'light', intensity: 2, color: '#ffffff' },
      hoverBehavior: { type: 'tilt3d', amount: 10 },
      clickEffect: { type: 'spark', count: 15, spread: 1 },
      scrollTransform: { type: 'parallax', layers: 3, intensity: 0.4 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 0.5, threshold: 0.9 },
      chromaticAberration: { enabled: true, offset: 0.001 },
      vignette: { enabled: true, darkness: 0.2 },
      noise: { enabled: false, opacity: 0 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: true, amount: 0.01 },
    },
    content: {
      typographyStyle: 'embedded',
      contentPlacement: 'layered',
      revealAnimation: 'fade',
      interactiveElements: true,
    },
    signature: {
      name: 'Refraction Layers',
      description: 'Stacked glass panels with realistic refraction',
      shaderKey: 'glassArchitecture',
    },
  },

  {
    id: 'silk-flow',
    name: 'Silk Flow',
    category: 'material',
    environment: {
      fogType: 'none',
      fogDensity: 0,
      fogColor: '#000000',
      ambientIntensity: 0.4,
      skyType: 'gradient',
      groundReflection: false,
      particleSystem: null,
    },
    camera: {
      type: 'static',
      fov: 50,
      driftSpeed: 0,
      driftAmount: 0,
      scrollBehavior: 'parallax',
      depthOfField: false,
      dofFocusDistance: 0,
      dofBokehScale: 0,
    },
    interaction: {
      cursorEffect: { type: 'ripple', amplitude: 0.8, frequency: 1 },
      hoverBehavior: { type: 'float', distance: 0.1 },
      clickEffect: { type: 'shockwave', radius: 2, speed: 0.5 },
      scrollTransform: { type: 'parallax', layers: 5, intensity: 1 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 0.4, threshold: 0.9 },
      chromaticAberration: { enabled: false, offset: 0 },
      vignette: { enabled: true, darkness: 0.3 },
      noise: { enabled: false, opacity: 0 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'floating',
      contentPlacement: 'center',
      revealAnimation: 'wave',
      interactiveElements: true,
    },
    signature: {
      name: 'Fabric Physics',
      description: 'Flowing silk responds to cursor movement',
      shaderKey: 'silkFlow',
    },
  },

  // === SURREAL WORLDS ===
  {
    id: 'floating-islands',
    name: 'Floating Islands',
    category: 'surreal',
    environment: {
      fogType: 'exponential',
      fogDensity: 0.008,
      fogColor: '#e8f0ff',
      ambientIntensity: 0.5,
      skyType: 'procedural',
      groundReflection: false,
      particleSystem: { type: 'bubbles', count: 200, size: [0.02, 0.08], speed: 0.2, spread: 30, reactToCursor: true },
    },
    camera: {
      type: 'fly',
      fov: 60,
      driftSpeed: 0.03,
      driftAmount: 2,
      scrollBehavior: 'parallax',
      depthOfField: true,
      dofFocusDistance: 15,
      dofBokehScale: 4,
    },
    interaction: {
      cursorEffect: { type: 'gravity', strength: 1, radius: 4 },
      hoverBehavior: { type: 'float', distance: 0.5 },
      clickEffect: { type: 'portal', duration: 1 },
      scrollTransform: { type: 'parallax', layers: 6, intensity: 1.2 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 0.6, threshold: 0.85 },
      chromaticAberration: { enabled: false, offset: 0 },
      vignette: { enabled: true, darkness: 0.25 },
      noise: { enabled: false, opacity: 0 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: false, amount: 0 },
    },
    content: {
      typographyStyle: 'floating',
      contentPlacement: 'scattered',
      revealAnimation: 'fade',
      interactiveElements: true,
    },
    signature: {
      name: 'Impossible Gravity',
      description: 'Content floats on suspended landmasses',
      shaderKey: 'floatingIslands',
    },
  },

  {
    id: 'mirror-dimension',
    name: 'Mirror Dimension',
    category: 'surreal',
    environment: {
      fogType: 'none',
      fogDensity: 0,
      fogColor: '#000000',
      ambientIntensity: 0.3,
      skyType: 'procedural',
      groundReflection: true,
      particleSystem: null,
    },
    camera: {
      type: 'cinematic',
      fov: 75,
      driftSpeed: 0.04,
      driftAmount: 1.5,
      scrollBehavior: 'morph',
      depthOfField: true,
      dofFocusDistance: 8,
      dofBokehScale: 3,
    },
    interaction: {
      cursorEffect: { type: 'distort', amount: 0.4 },
      hoverBehavior: { type: 'morph', target: 'invert' },
      clickEffect: { type: 'shockwave', radius: 5, speed: 2 },
      scrollTransform: { type: 'morph', stages: 4 },
    },
    postProcessing: {
      bloom: { enabled: true, intensity: 1, threshold: 0.8 },
      chromaticAberration: { enabled: true, offset: 0.004 },
      vignette: { enabled: true, darkness: 0.4 },
      noise: { enabled: false, opacity: 0 },
      scanlines: { enabled: false, density: 0 },
      glitch: { enabled: false, intensity: 0 },
      distortion: { enabled: true, amount: 0.04 },
    },
    content: {
      typographyStyle: 'morphing',
      contentPlacement: 'center',
      revealAnimation: 'wave',
      interactiveElements: true,
    },
    signature: {
      name: 'Kaleidoscope Reality',
      description: 'Space folds and reflects impossibly',
      shaderKey: 'mirrorDimension',
    },
  },
] as const;

export function getArchetypeById(id: string): WorldArchetype | undefined {
  return WORLD_ARCHETYPES.find(a => a.id === id);
}

export function getArchetypesByCategory(category: WorldCategory): WorldArchetype[] {
  return WORLD_ARCHETYPES.filter(a => a.category === category);
}

export function getAllCategories(): WorldCategory[] {
  return ['liquid', 'cosmic', 'organic', 'geometric', 'atmospheric', 'digital', 'material', 'surreal'];
}
