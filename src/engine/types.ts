/**
 * Experience Engine — Core Types
 *
 * These types define the complete blueprint system.
 * Everything derives from these structures.
 */

// ============================================================================
// SEED & DETERMINISM
// ============================================================================

export interface SeedState {
  seed: string;
  rng: () => number;
  pick: <T>(array: T[]) => T;
  pickN: <T>(array: T[], n: number) => T[];
  range: (min: number, max: number) => number;
  rangeInt: (min: number, max: number) => number;
  chance: (probability: number) => boolean;
  gaussian: (mean: number, stdDev: number) => number;
  shuffle: <T>(array: T[]) => T[];
  uuid: () => string;
}

// ============================================================================
// BRAND
// ============================================================================

export type Industry =
  | 'technology' | 'finance' | 'healthcare' | 'ecommerce' | 'creative'
  | 'education' | 'travel' | 'food' | 'fashion' | 'entertainment'
  | 'architecture' | 'automotive' | 'energy' | 'real-estate' | 'wellness'
  | 'music' | 'gaming' | 'sports' | 'media' | 'nonprofit';

export type BrandPersonality =
  | 'bold' | 'minimal' | 'playful' | 'sophisticated' | 'technical'
  | 'organic' | 'futuristic' | 'vintage' | 'luxurious' | 'rebellious'
  | 'friendly' | 'mysterious' | 'elegant' | 'raw' | 'premium';

export type BrandVoice =
  | 'authoritative' | 'conversational' | 'inspiring' | 'technical'
  | 'poetic' | 'minimal' | 'provocative' | 'warm' | 'edgy' | 'sophisticated';

export interface Brand {
  name: string;
  tagline: string;
  mission: string;
  industry: Industry;
  personality: BrandPersonality;
  voice: BrandVoice;
  targetAudience: string;
  products: Product[];
  values: string[];
  story: string;
  founded: number;
  location: string;
}

export interface Product {
  name: string;
  description: string;
  price?: string | undefined;
  features: string[];
  category: string;
}

// ============================================================================
// CREATIVE DIRECTION
// ============================================================================

export type Mood =
  | 'energetic' | 'calm' | 'mysterious' | 'joyful' | 'intense'
  | 'dreamy' | 'bold' | 'minimal' | 'chaotic' | 'serene'
  | 'futuristic' | 'nostalgic' | 'raw' | 'polished' | 'experimental';

export type VisualConcept =
  | 'liquid-metal' | 'glass-morphism' | 'brutalist' | 'neo-tokyo'
  | 'organic-growth' | 'cosmic-void' | 'crystal-lattice' | 'paper-craft'
  | 'neon-noir' | 'swiss-precision' | 'retro-futurism' | 'bio-mechanical'
  | 'minimalist-zen' | 'maximalist-chaos' | 'architectural' | 'editorial'
  | 'cinematic' | 'abstract-geometric' | 'natural-elements' | 'digital-glitch';

export interface CreativeDirection {
  mood: Mood;
  visualConcept: VisualConcept;
  colorStrategy: ColorStrategy;
  typographyStrategy: TypographyStrategy;
  spaceStrategy: SpaceStrategy;
  textureStrategy: TextureStrategy;
  lightingStrategy: LightingStrategy;
  references: string[];
}

// ============================================================================
// DESIGN SYSTEM
// ============================================================================

export interface ColorStrategy {
  mode: 'monochromatic' | 'complementary' | 'triadic' | 'analogous' | 'split-complementary';
  temperature: 'warm' | 'cool' | 'neutral';
  saturation: 'muted' | 'vibrant' | 'mixed';
  contrast: 'high' | 'medium' | 'low';
}

export interface ColorPalette {
  background: string;
  foreground: string;
  primary: string;
  secondary: string;
  accent: string;
  muted: string;
  highlight: string;
  shadow: string;
  gradient: {
    from: string;
    via?: string | undefined;
    to: string;
    angle: number;
  };
}

export type TypefaceCategory =
  | 'geometric-sans' | 'humanist-sans' | 'neo-grotesque' | 'slab-serif'
  | 'old-style-serif' | 'modern-serif' | 'display' | 'monospace'
  | 'handwritten' | 'experimental';

export interface TypographyStrategy {
  headingCategory: TypefaceCategory;
  bodyCategory: TypefaceCategory;
  scale: 'compact' | 'standard' | 'expanded' | 'dramatic';
  weight: 'light' | 'regular' | 'bold' | 'black';
  letterSpacing: 'tight' | 'normal' | 'wide' | 'extreme';
  casing: 'normal' | 'uppercase' | 'mixed';
}

export interface Typography {
  headingFont: string;
  bodyFont: string;
  monoFont: string;
  baseSize: number;
  scaleRatio: number;
  lineHeight: number;
  letterSpacing: number;
  headingWeight: number;
  bodyWeight: number;
}

export interface SpaceStrategy {
  density: 'compact' | 'comfortable' | 'spacious' | 'expansive';
  rhythm: 'regular' | 'syncopated' | 'chaotic';
  whitespace: 'minimal' | 'balanced' | 'generous' | 'extreme';
}

export interface TextureStrategy {
  primary: 'smooth' | 'grain' | 'noise' | 'pattern' | 'organic';
  intensity: number;
  blend: 'overlay' | 'multiply' | 'screen' | 'soft-light';
}

export interface LightingStrategy {
  style: 'flat' | 'dramatic' | 'soft' | 'neon' | 'natural' | 'studio';
  direction: 'top' | 'side' | 'back' | 'multi' | 'ambient';
  intensity: number;
  shadows: 'none' | 'soft' | 'hard' | 'dramatic';
}

// ============================================================================
// LAYOUT SYSTEM
// ============================================================================

export type LayoutSystem =
  | 'editorial' | 'swiss-grid' | 'magazine' | 'architectural'
  | 'gallery' | 'asymmetrical' | 'radial' | 'story-driven'
  | 'horizontal' | 'vertical' | 'hybrid' | 'infinite-canvas'
  | 'procedural' | 'floating' | 'organic' | 'cinematic'
  | 'bento' | 'masonry' | 'split-screen' | 'layered';

export type NavigationStyle =
  | 'hidden' | 'minimal' | 'fullscreen' | 'sidebar'
  | 'bottom' | 'contextual' | 'scroll-based' | 'radial'
  | 'floating' | 'integrated' | 'gesture' | 'command-palette';

export interface LayoutBlueprint {
  system: LayoutSystem;
  navigation: NavigationStyle;
  sections: SectionBlueprint[];
  grid: GridDefinition;
  breakpoints: Breakpoints;
}

export interface SectionBlueprint {
  id: string;
  type: SectionType;
  layout: SectionLayout;
  content: SectionContent;
  animation: SectionAnimation;
  interaction: SectionInteraction;
}

export type SectionType =
  | 'hero' | 'statement' | 'showcase' | 'gallery' | 'story'
  | 'comparison' | 'timeline' | 'stats' | 'testimonials' | 'team'
  | 'products' | 'process' | 'features' | 'cta' | 'contact'
  | 'immersive' | 'split' | 'fullscreen' | 'floating' | 'layered';

export interface SectionLayout {
  columns: number;
  rows: number;
  gap: number;
  padding: number;
  alignment: 'start' | 'center' | 'end' | 'stretch';
  distribution: 'even' | 'weighted' | 'organic';
}

export interface SectionContent {
  headline?: string | undefined;
  subheadline?: string | undefined;
  body?: string | undefined;
  media?: MediaContent[] | undefined;
  items?: ContentItem[] | undefined;
}

export interface MediaContent {
  type: 'image' | 'video' | '3d-model' | 'shader' | 'canvas';
  src?: string;
  alt?: string;
  aspectRatio?: string;
}

export interface ContentItem {
  title: string;
  description?: string | undefined;
  icon?: string | undefined;
  image?: string | undefined;
  link?: string | undefined;
}

export interface GridDefinition {
  columns: number;
  rows: number;
  gutterX: number;
  gutterY: number;
  marginX: number;
  marginY: number;
}

export interface Breakpoints {
  mobile: number;
  tablet: number;
  desktop: number;
  wide: number;
}

// ============================================================================
// SCROLL SYSTEM
// ============================================================================

export type ScrollBehavior =
  | 'camera-movement' | 'scene-transition' | 'morphing' | 'parallax'
  | 'infinite' | 'pinned-story' | 'horizontal-travel' | 'world-rotation'
  | 'object-assembly' | 'timeline' | 'portal' | 'depth-change'
  | 'reveal' | 'zoom' | 'perspective-shift' | 'narrative';

export interface ScrollBlueprint {
  behavior: ScrollBehavior;
  smoothing: number;
  inertia: number;
  stages: ScrollStage[];
  triggers: ScrollTrigger[];
}

export interface ScrollStage {
  id: string;
  start: number;
  end: number;
  effects: ScrollEffect[];
}

export interface ScrollEffect {
  type: 'transform' | 'opacity' | 'scale' | 'rotate' | 'morph' | 'shader' | 'camera';
  target: string;
  from: Record<string, number>;
  to: Record<string, number>;
  easing: string;
}

export interface ScrollTrigger {
  element: string;
  start: string;
  end: string;
  scrub: boolean | number;
  pin: boolean;
  anticipate: boolean;
}

// ============================================================================
// INTERACTION SYSTEM
// ============================================================================

export type InteractionLanguage =
  | 'magnetic' | 'physics' | 'pointer-light' | 'cursor-trail'
  | 'particle-response' | 'geometry-morph' | 'shader-driven'
  | 'hover-morph' | 'liquid' | 'procedural-distortion'
  | 'raycast' | 'depth' | 'spring' | 'elastic' | 'repel';

export interface InteractionBlueprint {
  language: InteractionLanguage;
  cursor: CursorConfig;
  hover: HoverConfig;
  click: ClickConfig;
  drag: DragConfig;
  scroll: ScrollInteractionConfig;
}

export interface CursorConfig {
  style: 'default' | 'custom' | 'hidden' | 'trail' | 'magnetic';
  size: number;
  color: string;
  blend: string;
  trail?: {
    length: number;
    decay: number;
    color: string;
  };
}

export interface HoverConfig {
  effect: 'none' | 'scale' | 'glow' | 'morph' | 'magnetic' | 'reveal' | 'distort';
  intensity: number;
  duration: number;
  easing: string;
}

export interface ClickConfig {
  effect: 'none' | 'ripple' | 'burst' | 'pulse' | 'flash' | 'morph';
  intensity: number;
  duration: number;
}

export interface DragConfig {
  enabled: boolean;
  momentum: boolean;
  bounds: boolean;
  snapPoints?: number[] | undefined;
}

export interface ScrollInteractionConfig {
  progressIndicator: boolean;
  scrollSnap: boolean;
  smoothScroll: boolean;
  parallaxLayers: number;
}

// ============================================================================
// ANIMATION SYSTEM
// ============================================================================

export type MotionLanguage =
  | 'mechanical' | 'organic' | 'liquid' | 'elastic'
  | 'architectural' | 'dreamlike' | 'physics-based' | 'minimal'
  | 'hyper-dynamic' | 'glitch' | 'smooth' | 'snappy'
  | 'floating' | 'bouncy' | 'rigid';

export interface AnimationBlueprint {
  motionLanguage: MotionLanguage;
  entranceAnimations: EntranceAnimation[];
  loopAnimations: LoopAnimation[];
  transitionAnimations: TransitionAnimation[];
  microInteractions: MicroInteraction[];
  timing: AnimationTiming;
}

export interface EntranceAnimation {
  target: string;
  type: 'fade' | 'slide' | 'scale' | 'rotate' | 'blur' | 'clip' | 'morph' | 'custom';
  direction?: 'up' | 'down' | 'left' | 'right' | undefined;
  duration: number;
  delay: number;
  easing: string;
  stagger?: number | undefined;
}

export interface LoopAnimation {
  target: string;
  type: 'float' | 'rotate' | 'pulse' | 'wave' | 'breathe' | 'orbit' | 'morph';
  duration: number;
  intensity: number;
  easing: string;
}

export interface TransitionAnimation {
  from: string;
  to: string;
  type: 'fade' | 'slide' | 'morph' | 'zoom' | 'flip' | 'portal';
  duration: number;
  easing: string;
}

export interface MicroInteraction {
  trigger: 'hover' | 'click' | 'focus' | 'scroll';
  target: string;
  effect: string;
  duration: number;
}

export interface AnimationTiming {
  baseSpeed: number;
  staggerBase: number;
  entranceDelay: number;
  transitionDuration: number;
}

export interface SectionAnimation {
  entrance: EntranceAnimation;
  loop?: LoopAnimation;
  exit?: EntranceAnimation;
}

export interface SectionInteraction {
  hover?: HoverConfig | undefined;
  click?: ClickConfig | undefined;
  parallax?: {
    intensity: number;
    direction: 'vertical' | 'horizontal' | 'both';
  } | undefined;
}

// ============================================================================
// 3D SYSTEM
// ============================================================================

export type SceneType =
  | 'environment' | 'product' | 'abstract' | 'architectural'
  | 'organic' | 'particle' | 'fluid' | 'geometric'
  | 'landscape' | 'character' | 'data-viz' | 'mixed';

export interface Scene3DBlueprint {
  type: SceneType;
  camera: CameraConfig;
  lighting: Lighting3DConfig;
  environment: EnvironmentConfig;
  objects: Object3D[];
  effects: Effect3D[];
  interaction: Interaction3DConfig;
}

export interface CameraConfig {
  type: 'perspective' | 'orthographic';
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  near: number;
  far: number;
  movement: 'static' | 'orbit' | 'dolly' | 'follow' | 'cinematic';
  drift?: {
    amplitude: [number, number, number];
    speed: number;
  } | undefined;
}

export interface Lighting3DConfig {
  ambient: { color: string; intensity: number };
  directional?: { color: string; intensity: number; position: [number, number, number] } | undefined;
  point?: { color: string; intensity: number; position: [number, number, number] }[] | undefined;
  spot?: { color: string; intensity: number; position: [number, number, number]; angle: number }[] | undefined;
  environment?: string | undefined;
  hdri?: string | undefined;
}

export interface EnvironmentConfig {
  background: 'color' | 'gradient' | 'hdri' | 'shader' | 'scene';
  fog?: { type: 'linear' | 'exp' | 'exp2'; color: string; near?: number; far?: number; density?: number };
  skybox?: string;
  ground?: { type: 'plane' | 'grid' | 'reflection'; color: string };
}

export interface Object3D {
  id: string;
  type: 'primitive' | 'model' | 'instanced' | 'procedural' | 'text';
  geometry?: 'box' | 'sphere' | 'torus' | 'plane' | 'cylinder' | 'cone' | 'torusKnot' | 'icosahedron' | undefined;
  modelUrl?: string | undefined;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  material: MaterialConfig;
  animation?: ObjectAnimation | undefined;
  interaction?: ObjectInteraction | undefined;
}

export interface MaterialConfig {
  type: 'standard' | 'physical' | 'toon' | 'shader' | 'matcap';
  color?: string | undefined;
  metalness?: number | undefined;
  roughness?: number | undefined;
  emissive?: string | undefined;
  emissiveIntensity?: number | undefined;
  transmission?: number | undefined;
  thickness?: number | undefined;
  shaderName?: string | undefined;
  shaderParams?: Record<string, unknown> | undefined;
}

export interface ObjectAnimation {
  type: 'float' | 'rotate' | 'orbit' | 'morph' | 'custom';
  speed: number;
  amplitude: number;
  axis?: [number, number, number];
}

export interface ObjectInteraction {
  hover?: { scale?: number; emissive?: string; rotation?: [number, number, number] };
  click?: { action: 'link' | 'modal' | 'animate' | 'reveal' };
  drag?: boolean;
}

export interface Effect3D {
  type: 'bloom' | 'dof' | 'ssao' | 'ssr' | 'chromatic' | 'vignette' | 'noise' | 'godrays' | 'outline';
  params: Record<string, number | boolean | string>;
}

export interface Interaction3DConfig {
  orbitControls: boolean;
  raycast: boolean;
  physics: boolean;
  pointerLight: boolean;
}

// ============================================================================
// SHADER SYSTEM
// ============================================================================

export type ShaderPreset =
  | 'liquid-chrome' | 'glass' | 'crystal' | 'aurora' | 'nebula'
  | 'noise-flow' | 'gradient-flow' | 'grid-distort' | 'wave'
  | 'voronoi' | 'fractal' | 'particles' | 'smoke' | 'fire'
  | 'water' | 'ice' | 'energy' | 'hologram' | 'glitch'
  | 'raymarched-sdf' | 'volumetric' | 'refraction' | 'caustics';

export interface ShaderBlueprint {
  preset: ShaderPreset;
  colors: string[];
  speed: number;
  scale: number;
  complexity: number;
  mouseInfluence: number;
  customUniforms?: Record<string, ShaderUniform>;
}

export interface ShaderUniform {
  type: 'float' | 'vec2' | 'vec3' | 'vec4' | 'sampler2D';
  value: number | number[] | string;
}

// ============================================================================
// ASSET SYSTEM
// ============================================================================

export interface AssetPlan {
  images: ImageAsset[];
  models: ModelAsset[];
  textures: TextureAsset[];
  fonts: FontAsset[];
  videos: VideoAsset[];
}

export interface ImageAsset {
  id: string;
  purpose: 'hero' | 'product' | 'background' | 'team' | 'gallery' | 'icon';
  style: 'photo' | 'illustration' | 'abstract' | '3d-render';
  aspectRatio: string;
  description: string;
  source?: string;
}

export interface ModelAsset {
  id: string;
  purpose: 'hero' | 'product' | 'decoration' | 'environment' | 'interactive';
  style: 'realistic' | 'stylized' | 'abstract' | 'low-poly';
  description: string;
  source?: 'sketchfab' | 'poly-pizza' | 'procedural' | 'custom';
  url?: string;
}

export interface TextureAsset {
  id: string;
  type: 'diffuse' | 'normal' | 'roughness' | 'metalness' | 'emissive' | 'hdri';
  source?: 'poly-haven' | 'ambient-cg' | 'procedural';
  url?: string;
}

export interface FontAsset {
  id: string;
  family: string;
  weights: number[];
  source: 'google' | 'adobe' | 'custom';
  url?: string;
}

export interface VideoAsset {
  id: string;
  purpose: 'background' | 'hero' | 'product' | 'testimonial';
  aspectRatio: string;
  loop: boolean;
  autoplay: boolean;
  muted: boolean;
}

// ============================================================================
// COMPLETE EXPERIENCE BLUEPRINT
// ============================================================================

export interface ExperienceBlueprint {
  meta: {
    seed: string;
    version: string;
    generatedAt: string;
  };
  brand: Brand;
  creative: CreativeDirection;
  colors: ColorPalette;
  typography: Typography;
  layout: LayoutBlueprint;
  scroll: ScrollBlueprint;
  interaction: InteractionBlueprint;
  animation: AnimationBlueprint;
  scene3d: Scene3DBlueprint;
  shaders: ShaderBlueprint[];
  assets: AssetPlan;
  content: ContentBlueprint;
  performance: PerformanceBudget;
}

export interface ContentBlueprint {
  pages: PageContent[];
  navigation: NavigationContent;
  footer: FooterContent;
  meta: MetaContent;
}

export interface PageContent {
  id: string;
  title: string;
  sections: SectionContent[];
}

export interface NavigationContent {
  logo: string;
  items: { label: string; href: string }[];
  cta?: { label: string; href: string };
}

export interface FooterContent {
  columns: { title: string; links: { label: string; href: string }[] }[];
  social: { platform: string; url: string }[];
  copyright: string;
}

export interface MetaContent {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
}

export interface PerformanceBudget {
  targetFPS: number;
  maxTextureSize: number;
  maxPolyCount: number;
  maxFileSize: number;
  lazyLoadThreshold: number;
  lod: boolean;
}
