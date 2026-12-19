/**
 * Animation Generator
 *
 * Every site has its own motion language.
 * Not random movement — intentional choreography.
 */

import type {
  SeedState,
  CreativeDirection,
  AnimationBlueprint,
  MotionLanguage,
  EntranceAnimation,
  LoopAnimation,
  TransitionAnimation,
  MicroInteraction,
  AnimationTiming,
  LayoutBlueprint,
} from '../types';

const CONCEPT_MOTION: Record<string, MotionLanguage[]> = {
  'liquid-metal': ['liquid', 'smooth', 'floating'],
  'glass-morphism': ['smooth', 'floating', 'elastic'],
  'brutalist': ['mechanical', 'rigid', 'snappy'],
  'neo-tokyo': ['snappy', 'glitch', 'hyper-dynamic'],
  'organic-growth': ['organic', 'elastic', 'floating'],
  'cosmic-void': ['floating', 'dreamlike', 'smooth'],
  'crystal-lattice': ['smooth', 'floating', 'elastic'],
  'paper-craft': ['bouncy', 'elastic', 'organic'],
  'neon-noir': ['snappy', 'smooth', 'glitch'],
  'swiss-precision': ['mechanical', 'snappy', 'minimal'],
  'retro-futurism': ['bouncy', 'snappy', 'elastic'],
  'bio-mechanical': ['organic', 'smooth', 'mechanical'],
  'minimalist-zen': ['minimal', 'smooth', 'floating'],
  'maximalist-chaos': ['hyper-dynamic', 'bouncy', 'glitch'],
  'architectural': ['mechanical', 'smooth', 'rigid'],
  'editorial': ['smooth', 'minimal', 'snappy'],
  'cinematic': ['smooth', 'dreamlike', 'floating'],
  'abstract-geometric': ['snappy', 'mechanical', 'bouncy'],
  'natural-elements': ['organic', 'floating', 'smooth'],
  'digital-glitch': ['glitch', 'snappy', 'hyper-dynamic'],
};

const MOTION_EASINGS: Record<MotionLanguage, string[]> = {
  mechanical: ['steps(8)', 'linear', 'ease-in-out'],
  organic: ['cubic-bezier(0.34, 1.56, 0.64, 1)', 'ease-out', 'cubic-bezier(0.22, 1, 0.36, 1)'],
  liquid: ['cubic-bezier(0.4, 0, 0.2, 1)', 'cubic-bezier(0.33, 1, 0.68, 1)', 'ease-in-out'],
  elastic: ['cubic-bezier(0.68, -0.55, 0.27, 1.55)', 'cubic-bezier(0.34, 1.56, 0.64, 1)'],
  architectural: ['cubic-bezier(0.4, 0, 0.2, 1)', 'ease-in-out', 'linear'],
  dreamlike: ['cubic-bezier(0.22, 1, 0.36, 1)', 'ease-out', 'cubic-bezier(0.33, 1, 0.68, 1)'],
  'physics-based': ['cubic-bezier(0.34, 1.56, 0.64, 1)', 'cubic-bezier(0.68, -0.55, 0.27, 1.55)'],
  minimal: ['ease-out', 'ease-in-out', 'cubic-bezier(0.4, 0, 0.2, 1)'],
  'hyper-dynamic': ['cubic-bezier(0.16, 1, 0.3, 1)', 'cubic-bezier(0, 0.55, 0.45, 1)'],
  glitch: ['steps(4)', 'steps(2)', 'cubic-bezier(0.16, 1, 0.3, 1)'],
  smooth: ['cubic-bezier(0.4, 0, 0.2, 1)', 'ease-out', 'cubic-bezier(0.22, 1, 0.36, 1)'],
  snappy: ['cubic-bezier(0.16, 1, 0.3, 1)', 'cubic-bezier(0, 0.55, 0.45, 1)', 'ease-out'],
  floating: ['cubic-bezier(0.33, 1, 0.68, 1)', 'ease-in-out', 'cubic-bezier(0.22, 1, 0.36, 1)'],
  bouncy: ['cubic-bezier(0.68, -0.55, 0.27, 1.55)', 'cubic-bezier(0.34, 1.56, 0.64, 1)'],
  rigid: ['linear', 'ease-in-out', 'steps(1)'],
};

export function generateAnimation(
  seed: SeedState,
  creative: CreativeDirection,
  layout: LayoutBlueprint
): AnimationBlueprint {
  const { pick } = seed;

  const conceptMotions = CONCEPT_MOTION[creative.visualConcept] || ['smooth', 'minimal'];
  const motionLanguage = pick(conceptMotions);

  const entranceAnimations = generateEntranceAnimations(seed, motionLanguage, layout);
  const loopAnimations = generateLoopAnimations(seed, motionLanguage, creative);
  const transitionAnimations = generateTransitionAnimations(seed, motionLanguage);
  const microInteractions = generateMicroInteractions(seed, motionLanguage);
  const timing = generateTiming(seed, motionLanguage);

  return {
    motionLanguage,
    entranceAnimations,
    loopAnimations,
    transitionAnimations,
    microInteractions,
    timing,
  };
}

function generateEntranceAnimations(
  seed: SeedState,
  motion: MotionLanguage,
  _layout: LayoutBlueprint
): EntranceAnimation[] {
  const { pick, range } = seed;

  const entranceTypes: Record<MotionLanguage, EntranceAnimation['type'][]> = {
    mechanical: ['clip', 'slide', 'scale'],
    organic: ['fade', 'blur', 'morph'],
    liquid: ['morph', 'blur', 'fade'],
    elastic: ['scale', 'slide', 'morph'],
    architectural: ['clip', 'slide', 'fade'],
    dreamlike: ['blur', 'fade', 'morph'],
    'physics-based': ['scale', 'slide', 'rotate'],
    minimal: ['fade', 'blur'],
    'hyper-dynamic': ['scale', 'rotate', 'slide', 'clip'],
    glitch: ['clip', 'morph', 'custom'],
    smooth: ['fade', 'slide', 'blur'],
    snappy: ['clip', 'scale', 'slide'],
    floating: ['fade', 'blur', 'scale'],
    bouncy: ['scale', 'slide', 'rotate'],
    rigid: ['clip', 'slide', 'fade'],
  };

  const types = entranceTypes[motion] || entranceTypes.smooth!;
  const easings = MOTION_EASINGS[motion] || MOTION_EASINGS.smooth!;

  const animations: EntranceAnimation[] = [];

  animations.push({
    target: 'hero',
    type: pick(types),
    direction: pick(['up', 'down', 'left', 'right']),
    duration: range(0.8, 1.5),
    delay: 0,
    easing: pick(easings),
  });

  animations.push({
    target: 'heading',
    type: pick(['fade', 'blur', 'clip', 'slide']),
    direction: 'up',
    duration: range(0.6, 1.2),
    delay: range(0.1, 0.3),
    easing: pick(easings),
  });

  animations.push({
    target: 'body-text',
    type: 'fade',
    duration: range(0.5, 0.8),
    delay: range(0.2, 0.4),
    easing: pick(easings),
  });

  animations.push({
    target: 'cta',
    type: pick(['fade', 'scale', 'slide']),
    direction: 'up',
    duration: range(0.4, 0.7),
    delay: range(0.3, 0.5),
    easing: pick(easings),
  });

  animations.push({
    target: 'grid-items',
    type: pick(types),
    direction: pick(['up', 'down']),
    duration: range(0.4, 0.8),
    delay: 0,
    easing: pick(easings),
    stagger: range(0.05, 0.15),
  });

  animations.push({
    target: 'image',
    type: pick(['scale', 'clip', 'blur', 'fade']),
    duration: range(0.6, 1.0),
    delay: range(0.1, 0.3),
    easing: pick(easings),
  });

  return animations;
}

function generateLoopAnimations(
  seed: SeedState,
  motion: MotionLanguage,
  _creative: CreativeDirection
): LoopAnimation[] {
  const { pick, range, chance } = seed;

  const loopTypes: Record<MotionLanguage, LoopAnimation['type'][]> = {
    mechanical: ['rotate', 'pulse'],
    organic: ['breathe', 'morph', 'wave'],
    liquid: ['morph', 'wave', 'float'],
    elastic: ['breathe', 'pulse', 'float'],
    architectural: ['rotate', 'float'],
    dreamlike: ['float', 'breathe', 'morph'],
    'physics-based': ['orbit', 'rotate', 'float'],
    minimal: ['breathe', 'float'],
    'hyper-dynamic': ['rotate', 'pulse', 'orbit'],
    glitch: ['pulse', 'morph'],
    smooth: ['float', 'breathe', 'rotate'],
    snappy: ['pulse', 'rotate'],
    floating: ['float', 'breathe', 'wave'],
    bouncy: ['pulse', 'breathe', 'float'],
    rigid: ['rotate'],
  };

  const types = loopTypes[motion] || loopTypes.smooth!;
  const animations: LoopAnimation[] = [];

  if (chance(0.7)) {
    animations.push({
      target: 'hero-3d',
      type: pick(types),
      duration: range(4, 12),
      intensity: range(0.3, 1.0),
      easing: 'ease-in-out',
    });
  }

  if (chance(0.5)) {
    animations.push({
      target: 'background',
      type: pick(['wave', 'breathe', 'morph']),
      duration: range(8, 20),
      intensity: range(0.1, 0.4),
      easing: 'ease-in-out',
    });
  }

  if (chance(0.4)) {
    animations.push({
      target: 'decorative',
      type: pick(types),
      duration: range(3, 8),
      intensity: range(0.2, 0.6),
      easing: 'ease-in-out',
    });
  }

  return animations;
}

function generateTransitionAnimations(
  seed: SeedState,
  motion: MotionLanguage
): TransitionAnimation[] {
  const { pick, range } = seed;

  const easings = MOTION_EASINGS[motion] || MOTION_EASINGS.smooth!;

  return [
    {
      from: 'page',
      to: 'page',
      type: pick(['fade', 'slide', 'morph', 'zoom', 'portal']),
      duration: range(0.4, 0.8),
      easing: pick(easings),
    },
    {
      from: 'section',
      to: 'section',
      type: pick(['fade', 'slide']),
      duration: range(0.3, 0.6),
      easing: pick(easings),
    },
    {
      from: 'modal',
      to: 'modal',
      type: pick(['fade', 'zoom', 'slide']),
      duration: range(0.2, 0.4),
      easing: pick(easings),
    },
  ];
}

function generateMicroInteractions(
  seed: SeedState,
  _motion: MotionLanguage
): MicroInteraction[] {
  const { pick, range } = seed;

  return [
    {
      trigger: 'hover',
      target: 'button',
      effect: pick(['scale', 'glow', 'lift', 'color-shift']),
      duration: range(0.15, 0.3),
    },
    {
      trigger: 'hover',
      target: 'link',
      effect: pick(['underline', 'color-shift', 'arrow']),
      duration: range(0.2, 0.35),
    },
    {
      trigger: 'click',
      target: 'button',
      effect: pick(['ripple', 'press', 'flash']),
      duration: range(0.3, 0.5),
    },
    {
      trigger: 'focus',
      target: 'input',
      effect: pick(['glow', 'outline', 'expand']),
      duration: range(0.2, 0.3),
    },
    {
      trigger: 'hover',
      target: 'card',
      effect: pick(['lift', 'tilt', 'glow', 'border']),
      duration: range(0.2, 0.4),
    },
  ];
}

function generateTiming(seed: SeedState, motion: MotionLanguage): AnimationTiming {
  const { range } = seed;

  const speedMultipliers: Record<MotionLanguage, number> = {
    mechanical: 0.8,
    organic: 1.2,
    liquid: 1.3,
    elastic: 0.9,
    architectural: 1.0,
    dreamlike: 1.5,
    'physics-based': 1.0,
    minimal: 0.7,
    'hyper-dynamic': 0.6,
    glitch: 0.5,
    smooth: 1.0,
    snappy: 0.6,
    floating: 1.4,
    bouncy: 0.8,
    rigid: 0.7,
  };

  const multiplier = speedMultipliers[motion] || 1.0;

  return {
    baseSpeed: multiplier,
    staggerBase: range(0.05, 0.12) * multiplier,
    entranceDelay: range(0.1, 0.3) * multiplier,
    transitionDuration: range(0.3, 0.6) * multiplier,
  };
}
