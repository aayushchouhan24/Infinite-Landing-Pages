/**
 * Experience Archetypes
 *
 * Each archetype defines a fundamentally different KIND of experience.
 * Not styling variations — completely different approaches.
 */

import type {
  ExperienceArchetype,
  ExperienceDefinition,
  RenderingApproach,
  CameraSystem,
  InteractionParadigm,
  ContentRevelation,
  TransitionSystem,
  MaterialLanguage,
  MotionLanguage,
  TypographyApproach,
  ColorMood,
} from './types';

interface ArchetypeConfig {
  rendering: RenderingApproach[];
  camera: CameraSystem[];
  interaction: InteractionParadigm[];
  revelation: ContentRevelation[];
  transition: TransitionSystem[];
  material: MaterialLanguage[];
  motion: MotionLanguage[];
  typography: TypographyApproach[];
  colorMood: ColorMood[];
}

export const ARCHETYPE_CONFIGS: Record<ExperienceArchetype, ArchetypeConfig> = {
  cinematic: {
    rendering: ['webgl-primary', 'layered'],
    camera: ['dolly', 'rail', 'cinematic'],
    interaction: ['scroll-driven', 'time-based'],
    revelation: ['progressive', 'triggered'],
    transition: ['spatial', 'morph', 'dissolve'],
    material: ['liquid-metal', 'glass', 'vapor'],
    motion: ['cinematic', 'liquid', 'ambient'],
    typography: ['monumental', 'minimal', 'integrated'],
    colorMood: ['void', 'gradient', 'monochrome'],
  },

  environment: {
    rendering: ['webgl-primary'],
    camera: ['orbit', 'free', 'first-person'],
    interaction: ['drag-explore', 'click-reveal', 'proximity'],
    revelation: ['ambient', 'interactive', 'all-visible'],
    transition: ['spatial', 'portal'],
    material: ['crystal', 'organic', 'stone', 'neon'],
    motion: ['organic', 'ambient', 'elastic'],
    typography: ['integrated', 'minimal', 'technical'],
    colorMood: ['void', 'neon', 'earth'],
  },

  installation: {
    rendering: ['webgl-primary', 'canvas-2d'],
    camera: ['static', 'orbit'],
    interaction: ['hover-react', 'physics-play', 'gesture'],
    revelation: ['interactive', 'generative'],
    transition: ['morph', 'glitch', 'dissolve'],
    material: ['liquid-metal', 'digital', 'vapor'],
    motion: ['elastic', 'liquid', 'glitch'],
    typography: ['minimal', 'experimental'],
    colorMood: ['void', 'acid', 'holographic'],
  },

  editorial: {
    rendering: ['dom-primary', 'layered', 'svg-driven'],
    camera: ['static', 'parallax'],
    interaction: ['scroll-driven', 'hover-react'],
    revelation: ['progressive', 'all-visible'],
    transition: ['cut', 'reveal', 'morph'],
    material: ['paper', 'stone', 'fabric'],
    motion: ['mechanical', 'cinematic', 'hyper'],
    typography: ['monumental', 'editorial', 'experimental'],
    colorMood: ['monochrome', 'void', 'pastel'],
  },

  interface: {
    rendering: ['dom-primary', 'hybrid'],
    camera: ['static'],
    interaction: ['click-reveal', 'hover-react', 'gesture'],
    revelation: ['all-visible', 'triggered'],
    transition: ['cut', 'morph', 'zoom'],
    material: ['glass', 'digital', 'neon'],
    motion: ['mechanical', 'hyper', 'elastic'],
    typography: ['technical', 'minimal'],
    colorMood: ['void', 'neon', 'monochrome'],
  },

  narrative: {
    rendering: ['layered', 'webgl-primary'],
    camera: ['dolly', 'cinematic', 'rail'],
    interaction: ['scroll-driven', 'click-reveal', 'time-based'],
    revelation: ['progressive', 'triggered'],
    transition: ['morph', 'reveal', 'portal'],
    material: ['paper', 'organic', 'vapor'],
    motion: ['cinematic', 'organic', 'liquid'],
    typography: ['editorial', 'handmade', 'kinetic'],
    colorMood: ['gradient', 'earth', 'pastel'],
  },

  playground: {
    rendering: ['webgl-primary', 'canvas-2d'],
    camera: ['static', 'orbit'],
    interaction: ['physics-play', 'hover-react', 'gesture', 'drag-explore'],
    revelation: ['interactive', 'generative'],
    transition: ['morph', 'dissolve', 'glitch'],
    material: ['liquid-metal', 'digital', 'organic'],
    motion: ['elastic', 'liquid', 'hyper'],
    typography: ['minimal', 'experimental', 'kinetic'],
    colorMood: ['acid', 'holographic', 'neon'],
  },

  portal: {
    rendering: ['webgl-primary', 'hybrid'],
    camera: ['dolly', 'cinematic', 'first-person'],
    interaction: ['click-reveal', 'scroll-driven', 'proximity'],
    revelation: ['triggered', 'progressive'],
    transition: ['portal', 'spatial', 'zoom'],
    material: ['glass', 'crystal', 'vapor', 'neon'],
    motion: ['liquid', 'cinematic', 'ambient'],
    typography: ['integrated', 'monumental', 'minimal'],
    colorMood: ['void', 'holographic', 'gradient'],
  },

  infinite: {
    rendering: ['webgl-primary', 'hybrid'],
    camera: ['dolly', 'rail', 'parallax'],
    interaction: ['scroll-driven', 'proximity'],
    revelation: ['generative', 'progressive'],
    transition: ['dissolve', 'morph', 'spatial'],
    material: ['digital', 'vapor', 'crystal'],
    motion: ['ambient', 'liquid', 'organic'],
    typography: ['minimal', 'technical', 'kinetic'],
    colorMood: ['void', 'gradient', 'holographic'],
  },

  performance: {
    rendering: ['webgl-primary', 'layered'],
    camera: ['cinematic', 'rail', 'dolly'],
    interaction: ['time-based', 'scroll-driven'],
    revelation: ['progressive', 'triggered'],
    transition: ['morph', 'cut', 'dissolve', 'glitch'],
    material: ['liquid-metal', 'neon', 'vapor'],
    motion: ['cinematic', 'hyper', 'glitch'],
    typography: ['monumental', 'kinetic', 'experimental'],
    colorMood: ['void', 'neon', 'acid'],
  },
};

export function selectArchetype(rng: () => number): ExperienceArchetype {
  const archetypes: ExperienceArchetype[] = [
    'cinematic', 'environment', 'installation', 'editorial', 'interface',
    'narrative', 'playground', 'portal', 'infinite', 'performance',
  ];
  return archetypes[Math.floor(rng() * archetypes.length)]!;
}

export function generateDefinition(
  archetype: ExperienceArchetype,
  rng: () => number
): ExperienceDefinition {
  const config = ARCHETYPE_CONFIGS[archetype];
  const pick = <T>(arr: T[]): T => arr[Math.floor(rng() * arr.length)]!;

  return {
    archetype,
    rendering: pick(config.rendering),
    camera: pick(config.camera),
    interaction: pick(config.interaction),
    revelation: pick(config.revelation),
    transition: pick(config.transition),
    material: pick(config.material),
    motion: pick(config.motion),
    typography: pick(config.typography),
    colorMood: pick(config.colorMood),
  };
}
