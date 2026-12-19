/**
 * Scroll Generator
 *
 * Scrolling transforms the world.
 * Nothing should simply move upward.
 */

import type {
  SeedState,
  CreativeDirection,
  LayoutBlueprint,
  ScrollBlueprint,
  ScrollBehavior,
  ScrollStage,
  ScrollEffect,
  ScrollTrigger,
} from '../types';
import { combineSeed, createSeedState } from '../seed';

const CONCEPT_SCROLL_BEHAVIORS: Record<string, ScrollBehavior[]> = {
  'liquid-metal': ['morphing', 'parallax', 'depth-change'],
  'glass-morphism': ['parallax', 'reveal', 'zoom'],
  'brutalist': ['camera-movement', 'scene-transition', 'pinned-story'],
  'neo-tokyo': ['horizontal-travel', 'camera-movement', 'portal'],
  'organic-growth': ['morphing', 'reveal', 'depth-change'],
  'cosmic-void': ['camera-movement', 'portal', 'zoom'],
  'crystal-lattice': ['perspective-shift', 'depth-change', 'reveal'],
  'paper-craft': ['parallax', 'reveal', 'object-assembly'],
  'neon-noir': ['camera-movement', 'scene-transition', 'narrative'],
  'swiss-precision': ['pinned-story', 'reveal', 'parallax'],
  'retro-futurism': ['horizontal-travel', 'object-assembly', 'zoom'],
  'bio-mechanical': ['morphing', 'camera-movement', 'depth-change'],
  'minimalist-zen': ['reveal', 'parallax', 'zoom'],
  'maximalist-chaos': ['scene-transition', 'portal', 'morphing'],
  'architectural': ['camera-movement', 'perspective-shift', 'reveal'],
  'editorial': ['pinned-story', 'reveal', 'parallax'],
  'cinematic': ['camera-movement', 'narrative', 'scene-transition'],
  'abstract-geometric': ['morphing', 'object-assembly', 'perspective-shift'],
  'natural-elements': ['parallax', 'reveal', 'depth-change'],
  'digital-glitch': ['scene-transition', 'morphing', 'portal'],
};

const LAYOUT_SCROLL_BEHAVIORS: Record<string, ScrollBehavior[]> = {
  'horizontal': ['horizontal-travel'],
  'story-driven': ['narrative', 'pinned-story'],
  'cinematic': ['camera-movement', 'scene-transition'],
  'infinite-canvas': ['zoom', 'camera-movement'],
  'layered': ['depth-change', 'parallax'],
};

export function generateScroll(
  seed: SeedState,
  creative: CreativeDirection,
  layout: LayoutBlueprint
): ScrollBlueprint {
  const { pick, range } = seed;

  const conceptBehaviors = CONCEPT_SCROLL_BEHAVIORS[creative.visualConcept] || ['parallax', 'reveal'];
  const layoutBehaviors = LAYOUT_SCROLL_BEHAVIORS[layout.system];

  const behaviors = layoutBehaviors || conceptBehaviors;
  const behavior = pick(behaviors);

  const smoothing = range(0.05, 0.15);
  const inertia = range(0.8, 0.95);

  const stages = generateScrollStages(seed, behavior, layout.sections.length);
  const triggers = generateScrollTriggers(seed, behavior, layout);

  return {
    behavior,
    smoothing,
    inertia,
    stages,
    triggers,
  };
}

function generateScrollStages(
  seed: SeedState,
  behavior: ScrollBehavior,
  sectionCount: number
): ScrollStage[] {
  const { uuid } = seed;

  const stages: ScrollStage[] = [];

  for (let i = 0; i < sectionCount; i++) {
    const stageSeed = createSeedState(combineSeed(seed.seed, 'stage', String(i)));
    const start = i / sectionCount;
    const end = (i + 1) / sectionCount;

    const effects = generateScrollEffects(stageSeed, behavior, i);

    stages.push({
      id: uuid(),
      start,
      end,
      effects,
    });
  }

  return stages;
}

function generateScrollEffects(
  seed: SeedState,
  behavior: ScrollBehavior,
  sectionIndex: number
): ScrollEffect[] {

  const effects: ScrollEffect[] = [];

  const behaviorEffects: Record<ScrollBehavior, ScrollEffect['type'][]> = {
    'camera-movement': ['camera', 'transform'],
    'scene-transition': ['opacity', 'transform', 'shader'],
    'morphing': ['morph', 'transform', 'scale'],
    'parallax': ['transform'],
    'infinite': ['transform'],
    'pinned-story': ['opacity', 'transform'],
    'horizontal-travel': ['transform'],
    'world-rotation': ['rotate', 'camera'],
    'object-assembly': ['transform', 'opacity', 'scale'],
    'timeline': ['transform', 'opacity'],
    'portal': ['shader', 'transform', 'opacity'],
    'depth-change': ['transform', 'scale', 'camera'],
    'reveal': ['opacity', 'transform', 'scale'],
    'zoom': ['scale', 'camera', 'opacity'],
    'perspective-shift': ['camera', 'transform', 'rotate'],
    'narrative': ['opacity', 'transform', 'camera'],
  };

  const allowedTypes = behaviorEffects[behavior] || ['transform', 'opacity'];

  for (const type of allowedTypes.slice(0, 2)) {
    const effect = generateEffect(seed, type, sectionIndex);
    if (effect) {
      effects.push(effect);
    }
  }

  return effects;
}

function generateEffect(
  seed: SeedState,
  type: ScrollEffect['type'],
  sectionIndex: number
): ScrollEffect | null {
  const { pick, range } = seed;

  const easings = [
    'linear',
    'ease-out',
    'ease-in-out',
    'cubic-bezier(0.4, 0, 0.2, 1)',
    'cubic-bezier(0.16, 1, 0.3, 1)',
  ];

  switch (type) {
    case 'transform':
      return {
        type: 'transform',
        target: `section-${sectionIndex}`,
        from: {
          y: pick([50, 100, 150]),
          opacity: 0,
        },
        to: {
          y: 0,
          opacity: 1,
        },
        easing: pick(easings),
      };

    case 'opacity':
      return {
        type: 'opacity',
        target: `section-${sectionIndex}`,
        from: { opacity: 0 },
        to: { opacity: 1 },
        easing: pick(easings),
      };

    case 'scale':
      return {
        type: 'scale',
        target: `section-${sectionIndex}`,
        from: { scale: pick([0.8, 0.9, 0.95]) },
        to: { scale: 1 },
        easing: pick(easings),
      };

    case 'rotate':
      return {
        type: 'rotate',
        target: `section-${sectionIndex}`,
        from: { rotateX: pick([5, 10, 15]), rotateY: pick([5, 10, 15]) },
        to: { rotateX: 0, rotateY: 0 },
        easing: pick(easings),
      };

    case 'morph':
      return {
        type: 'morph',
        target: `section-${sectionIndex}-shape`,
        from: { morphProgress: 0 },
        to: { morphProgress: 1 },
        easing: pick(easings),
      };

    case 'shader':
      return {
        type: 'shader',
        target: `section-${sectionIndex}-shader`,
        from: { progress: 0, distortion: range(0.1, 0.3) },
        to: { progress: 1, distortion: 0 },
        easing: pick(easings),
      };

    case 'camera':
      return {
        type: 'camera',
        target: 'camera',
        from: {
          x: pick([0, -2, 2]),
          y: pick([0, 1, 2]),
          z: pick([8, 10, 12]),
          fov: pick([45, 50, 55]),
        },
        to: {
          x: pick([0, 1, -1]),
          y: pick([0, 0.5, 1]),
          z: pick([6, 8, 10]),
          fov: pick([40, 45, 50]),
        },
        easing: pick(easings),
      };

    default:
      return null;
  }
}

function generateScrollTriggers(
  seed: SeedState,
  behavior: ScrollBehavior,
  layout: LayoutBlueprint
): ScrollTrigger[] {
  const { chance } = seed;

  const triggers: ScrollTrigger[] = [];

  layout.sections.forEach((_section, index) => {
    const shouldPin = behavior === 'pinned-story' && chance(0.4);
    const shouldScrub = chance(0.7);

    triggers.push({
      element: `#section-${index}`,
      start: 'top 80%',
      end: shouldPin ? '+=100%' : 'bottom 20%',
      scrub: shouldScrub ? 1 : false,
      pin: shouldPin,
      anticipate: chance(0.3),
    });
  });

  if (behavior === 'parallax') {
    triggers.push({
      element: '.parallax-layer',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      pin: false,
      anticipate: false,
    });
  }

  return triggers;
}
