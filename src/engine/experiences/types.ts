/**
 * Experience Engine — Core Types
 *
 * These define WHAT KIND of experience, not how it looks.
 */

export type ExperienceArchetype =
  | 'cinematic'      // Camera travels through 3D, interactive film
  | 'environment'    // Inside a 3D space, explore to navigate
  | 'installation'   // One powerful interactive piece, art-first
  | 'editorial'      // Typography-driven, experimental layouts
  | 'interface'      // Feels like software, dense and functional
  | 'narrative'      // Story unfolds through interaction
  | 'playground'     // Physics, particles, user-driven
  | 'portal'         // Distinct rooms connected by transitions
  | 'infinite'       // Procedural, endless, generative
  | 'performance';   // Time-based, choreographed

export type RenderingApproach =
  | 'webgl-primary'  // Three.js IS the experience
  | 'dom-primary'    // Traditional DOM, WebGL accents
  | 'layered'        // DOM floating over WebGL
  | 'hybrid'         // Seamless mix
  | 'canvas-2d'      // Custom 2D canvas
  | 'svg-driven';    // Animated SVG primary

export type CameraSystem =
  | 'static'         // Fixed camera, content moves
  | 'orbit'          // User-controlled rotation
  | 'dolly'          // Scroll drives forward/back
  | 'rail'           // Camera follows predefined path
  | 'free'           // User navigates freely
  | 'cinematic'      // Keyframed on triggers
  | 'parallax'       // Layers at different rates
  | 'first-person';  // Inside looking out

export type InteractionParadigm =
  | 'scroll-driven'  // Scroll controls everything
  | 'drag-explore'   // Click and drag to navigate
  | 'click-reveal'   // Click to reveal content
  | 'hover-react'    // Environment responds to cursor
  | 'physics-play'   // Objects have physics
  | 'gesture'        // Swipe, pinch, rotate
  | 'time-based'     // Unfolds over time
  | 'proximity';     // Cursor proximity affects elements

export type ContentRevelation =
  | 'all-visible'    // Everything visible immediately
  | 'progressive'    // Appears as you progress
  | 'triggered'      // Actions reveal content
  | 'ambient'        // Content is environment
  | 'interactive'    // Must interact to see
  | 'generative';    // Generated on the fly

export type TransitionSystem =
  | 'cut'            // Instant
  | 'morph'          // Elements transform
  | 'portal'         // Move through openings
  | 'spatial'        // Move through 3D space
  | 'zoom'           // Scale in/out
  | 'glitch'         // Distortion-based
  | 'reveal'         // Mask/unmask
  | 'dissolve';      // Particle dissolve

export type MaterialLanguage =
  | 'liquid-metal'   // Chrome, mercury
  | 'glass'          // Transparency, refraction
  | 'organic'        // Soft, biological
  | 'paper'          // Tactile, folded
  | 'crystal'        // Faceted, refractive
  | 'digital'        // Glitch, pixels
  | 'vapor'          // Volumetric, smoke
  | 'stone'          // Brutalist, concrete
  | 'neon'           // Emissive, glowing
  | 'fabric';        // Soft, flowing

export type MotionLanguage =
  | 'mechanical'     // Precise, stepped
  | 'organic'        // Flowing, natural
  | 'elastic'        // Bouncy, springy
  | 'liquid'         // Fluid, morphing
  | 'glitch'         // Stuttering, broken
  | 'cinematic'      // Slow, dramatic
  | 'hyper'          // Fast, snappy
  | 'ambient';       // Subtle, breathing

export type TypographyApproach =
  | 'monumental'     // Huge, architectural
  | 'editorial'      // Classic, refined
  | 'experimental'   // Broken, animated
  | 'technical'      // Monospace, data
  | 'handmade'       // Organic, imperfect
  | 'minimal'        // Barely there
  | 'kinetic'        // Moving, transforming
  | 'integrated';    // Part of 3D scene

export type ColorMood =
  | 'void'           // Near black, minimal color
  | 'monochrome'     // Single hue variations
  | 'neon'           // Bright on dark
  | 'pastel'         // Soft, muted
  | 'earth'          // Natural, warm
  | 'acid'           // Harsh, vibrant
  | 'gradient'       // Flowing color
  | 'holographic';   // Iridescent, shifting

export interface ExperienceDefinition {
  archetype: ExperienceArchetype;
  rendering: RenderingApproach;
  camera: CameraSystem;
  interaction: InteractionParadigm;
  revelation: ContentRevelation;
  transition: TransitionSystem;
  material: MaterialLanguage;
  motion: MotionLanguage;
  typography: TypographyApproach;
  colorMood: ColorMood;
}

export interface SceneConfig {
  background: BackgroundConfig;
  lighting: LightingConfig;
  atmosphere: AtmosphereConfig;
  objects: ObjectConfig[];
  camera: CameraConfig;
  postProcessing: PostProcessingConfig;
}

export interface BackgroundConfig {
  type: 'color' | 'gradient' | 'shader' | 'environment' | 'void';
  value: string | ShaderConfig | null;
}

export interface ShaderConfig {
  name: string;
  uniforms: Record<string, number | number[] | string>;
}

export interface LightingConfig {
  ambient: { color: string; intensity: number };
  lights: LightConfig[];
  environment?: string | undefined;
}

export interface LightConfig {
  type: 'directional' | 'point' | 'spot' | 'area';
  color: string;
  intensity: number;
  position: [number, number, number];
  target?: [number, number, number];
}

export interface AtmosphereConfig {
  fog?: { color: string; near: number; far: number };
  particles?: ParticleConfig;
  volumetric?: boolean;
}

export interface ParticleConfig {
  count: number;
  size: number;
  color: string;
  opacity: number;
  speed: number;
  spread: [number, number, number];
}

export interface ObjectConfig {
  id: string;
  type: 'geometry' | 'model' | 'text' | 'html' | 'shader-plane';
  geometry?: string | undefined;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  material: MaterialConfig;
  animation?: AnimationConfig | undefined;
  interaction?: ObjectInteractionConfig | undefined;
  content?: ContentConfig | undefined;
}

export interface MaterialConfig {
  type: 'standard' | 'physical' | 'shader' | 'toon' | 'matcap';
  color?: string | undefined;
  metalness?: number | undefined;
  roughness?: number | undefined;
  emissive?: string | undefined;
  transmission?: number | undefined;
  shaderName?: string | undefined;
}

export interface AnimationConfig {
  type: 'float' | 'rotate' | 'orbit' | 'morph' | 'path' | 'scroll-linked';
  params: Record<string, number>;
}

export interface ObjectInteractionConfig {
  hover?: { scale?: number; emissive?: string };
  click?: { action: string; target?: string };
  drag?: boolean;
}

export interface ContentConfig {
  type: 'text' | 'image' | 'video' | 'html';
  value: string;
  style?: Record<string, string | number>;
}

export interface CameraConfig {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  movement: CameraMovementConfig;
}

export interface CameraMovementConfig {
  type: CameraSystem;
  path?: [number, number, number][];
  bounds?: { min: [number, number, number]; max: [number, number, number] };
  speed?: number;
  damping?: number;
}

export interface PostProcessingConfig {
  bloom?: { intensity: number; threshold: number; radius: number };
  chromaticAberration?: { offset: number };
  vignette?: { darkness: number; offset: number };
  noise?: { intensity: number };
  dof?: { focusDistance: number; aperture: number };
}

export interface Brand {
  name: string;
  tagline: string;
  story: string;
  industry: string;
  personality: string[];
  products: Product[];
  voice: string;
}

export interface Product {
  name: string;
  description: string;
  features: string[];
}

export interface ExperienceBlueprint {
  seed: string;
  definition: ExperienceDefinition;
  scene: SceneConfig;
  brand: Brand;
  content: ContentPiece[];
  interactions: InteractionMapping[];
  timeline: TimelineEvent[];
}

export interface ContentPiece {
  id: string;
  type: 'headline' | 'body' | 'cta' | 'label' | 'stat' | 'quote';
  text: string;
  placement: 'scene' | 'overlay' | 'integrated';
  position?: [number, number, number] | undefined;
  trigger?: string | undefined;
}

export interface InteractionMapping {
  trigger: string;
  action: string;
  target: string;
  params?: Record<string, unknown>;
}

export interface TimelineEvent {
  time: number | string;
  action: string;
  target: string;
  params?: Record<string, unknown>;
}
