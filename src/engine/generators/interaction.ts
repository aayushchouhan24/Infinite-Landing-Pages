/**
 * Interaction Generator
 *
 * Every site has its own interaction language.
 * Cursor, hover, scroll, gestures — all unique.
 */

import type {
  SeedState,
  CreativeDirection,
  InteractionBlueprint,
  InteractionLanguage,
  CursorConfig,
  HoverConfig,
  ClickConfig,
  DragConfig,
  ScrollInteractionConfig,
} from '../types';

const CONCEPT_INTERACTIONS: Record<string, InteractionLanguage[]> = {
  'liquid-metal': ['liquid', 'shader-driven', 'hover-morph', 'magnetic'],
  'glass-morphism': ['magnetic', 'hover-morph', 'spring', 'elastic'],
  'brutalist': ['physics', 'repel', 'procedural-distortion', 'spring'],
  'neo-tokyo': ['particle-response', 'cursor-trail', 'shader-driven', 'raycast'],
  'organic-growth': ['elastic', 'spring', 'geometry-morph', 'hover-morph'],
  'cosmic-void': ['depth', 'raycast', 'particle-response', 'shader-driven'],
  'crystal-lattice': ['raycast', 'depth', 'shader-driven', 'spring'],
  'paper-craft': ['spring', 'elastic', 'physics', 'magnetic'],
  'neon-noir': ['pointer-light', 'cursor-trail', 'particle-response', 'shader-driven'],
  'swiss-precision': ['magnetic', 'spring', 'hover-morph', 'elastic'],
  'retro-futurism': ['spring', 'elastic', 'cursor-trail', 'magnetic'],
  'bio-mechanical': ['procedural-distortion', 'geometry-morph', 'shader-driven', 'raycast'],
  'minimalist-zen': ['spring', 'magnetic', 'hover-morph', 'elastic'],
  'maximalist-chaos': ['physics', 'particle-response', 'cursor-trail', 'procedural-distortion'],
  'architectural': ['magnetic', 'depth', 'spring', 'raycast'],
  'editorial': ['magnetic', 'hover-morph', 'spring', 'elastic'],
  'cinematic': ['depth', 'shader-driven', 'raycast', 'hover-morph'],
  'abstract-geometric': ['geometry-morph', 'spring', 'magnetic', 'elastic'],
  'natural-elements': ['elastic', 'spring', 'particle-response', 'hover-morph'],
  'digital-glitch': ['procedural-distortion', 'shader-driven', 'cursor-trail', 'particle-response'],
};

export function generateInteraction(
  seed: SeedState,
  creative: CreativeDirection
): InteractionBlueprint {
  const { pick } = seed;

  const conceptInteractions = CONCEPT_INTERACTIONS[creative.visualConcept] || ['magnetic', 'spring'];
  const language = pick(conceptInteractions);

  const cursor = generateCursor(seed, language, creative);
  const hover = generateHover(seed, language, creative);
  const click = generateClick(seed, language, creative);
  const drag = generateDrag(seed, language);
  const scroll = generateScrollInteraction(seed, creative);

  return {
    language,
    cursor,
    hover,
    click,
    drag,
    scroll,
  };
}

function generateCursor(
  seed: SeedState,
  language: InteractionLanguage,
  _creative: CreativeDirection
): CursorConfig {
  const { pick, range } = seed;

  const cursorStyles: Record<InteractionLanguage, CursorConfig['style'][]> = {
    magnetic: ['custom', 'magnetic', 'default'],
    physics: ['custom', 'trail', 'default'],
    'pointer-light': ['custom', 'hidden', 'default'],
    'cursor-trail': ['trail', 'custom', 'hidden'],
    'particle-response': ['custom', 'hidden', 'default'],
    'geometry-morph': ['custom', 'default'],
    'shader-driven': ['hidden', 'custom', 'default'],
    'hover-morph': ['custom', 'magnetic', 'default'],
    liquid: ['custom', 'trail', 'magnetic'],
    'procedural-distortion': ['custom', 'hidden', 'default'],
    raycast: ['custom', 'default'],
    depth: ['custom', 'default'],
    spring: ['custom', 'magnetic', 'default'],
    elastic: ['custom', 'magnetic', 'default'],
    repel: ['custom', 'default'],
  };

  const styles = cursorStyles[language] || ['default'];
  const style = pick(styles);

  const config: CursorConfig = {
    style,
    size: range(16, 48),
    color: 'var(--color-primary)',
    blend: pick(['normal', 'difference', 'exclusion', 'overlay']),
  };

  if (style === 'trail' || language === 'cursor-trail') {
    config.trail = {
      length: Math.round(range(5, 20)),
      decay: range(0.9, 0.98),
      color: 'var(--color-accent)',
    };
  }

  return config;
}

function generateHover(
  seed: SeedState,
  language: InteractionLanguage,
  _creative: CreativeDirection
): HoverConfig {
  const { pick, range } = seed;

  const languageEffects: Record<InteractionLanguage, HoverConfig['effect'][]> = {
    magnetic: ['magnetic', 'scale', 'glow'],
    physics: ['scale', 'glow', 'distort'],
    'pointer-light': ['glow', 'reveal', 'scale'],
    'cursor-trail': ['glow', 'scale', 'reveal'],
    'particle-response': ['glow', 'scale', 'reveal'],
    'geometry-morph': ['morph', 'scale', 'distort'],
    'shader-driven': ['distort', 'morph', 'glow'],
    'hover-morph': ['morph', 'scale', 'reveal'],
    liquid: ['morph', 'distort', 'glow'],
    'procedural-distortion': ['distort', 'morph', 'scale'],
    raycast: ['glow', 'scale', 'reveal'],
    depth: ['scale', 'glow', 'reveal'],
    spring: ['scale', 'glow', 'magnetic'],
    elastic: ['scale', 'morph', 'glow'],
    repel: ['scale', 'glow', 'distort'],
  };

  const effects = languageEffects[language] || ['scale', 'glow'];

  return {
    effect: pick(effects),
    intensity: range(0.5, 1.5),
    duration: range(0.15, 0.4),
    easing: pick(['ease-out', 'ease-in-out', 'cubic-bezier(0.34, 1.56, 0.64, 1)']),
  };
}

function generateClick(
  seed: SeedState,
  _language: InteractionLanguage,
  _creative: CreativeDirection
): ClickConfig {
  const { pick, range } = seed;

  const effects: ClickConfig['effect'][] = ['ripple', 'burst', 'pulse', 'flash', 'morph'];

  return {
    effect: pick(effects),
    intensity: range(0.5, 1.2),
    duration: range(0.3, 0.8),
  };
}

function generateDrag(seed: SeedState, language: InteractionLanguage): DragConfig {
  const { chance } = seed;

  const draggableLanguages: InteractionLanguage[] = ['physics', 'spring', 'elastic', 'magnetic'];
  const enabled = draggableLanguages.includes(language) && chance(0.3);

  return {
    enabled,
    momentum: enabled && chance(0.7),
    bounds: enabled && chance(0.5),
    snapPoints: undefined,
  };
}

function generateScrollInteraction(
  seed: SeedState,
  creative: CreativeDirection
): ScrollInteractionConfig {
  const { chance, rangeInt } = seed;

  return {
    progressIndicator: chance(0.4),
    scrollSnap: creative.spaceStrategy.rhythm === 'regular' && chance(0.3),
    smoothScroll: true,
    parallaxLayers: rangeInt(1, 5),
  };
}
