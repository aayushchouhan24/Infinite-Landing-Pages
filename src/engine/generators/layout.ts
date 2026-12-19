/**
 * Layout Generator
 *
 * Creates unique layouts based on rules, not templates.
 * No hero-features-cards-footer patterns.
 */

import type {
  SeedState,
  Brand,
  CreativeDirection,
  LayoutBlueprint,
  LayoutSystem,
  NavigationStyle,
  SectionBlueprint,
  SectionType,
  SectionLayout,
  SectionContent,
  SectionAnimation,
  SectionInteraction,
  GridDefinition,
  Breakpoints,
} from '../types';
import { combineSeed, createSeedState } from '../seed';

const CONCEPT_LAYOUTS: Record<string, LayoutSystem[]> = {
  'liquid-metal': ['cinematic', 'layered', 'floating', 'horizontal'],
  'glass-morphism': ['bento', 'floating', 'layered', 'swiss-grid'],
  'brutalist': ['asymmetrical', 'editorial', 'swiss-grid', 'procedural'],
  'neo-tokyo': ['cinematic', 'layered', 'horizontal', 'infinite-canvas'],
  'organic-growth': ['organic', 'floating', 'story-driven', 'masonry'],
  'cosmic-void': ['cinematic', 'infinite-canvas', 'layered', 'radial'],
  'crystal-lattice': ['radial', 'gallery', 'floating', 'architectural'],
  'paper-craft': ['masonry', 'story-driven', 'bento', 'gallery'],
  'neon-noir': ['cinematic', 'layered', 'horizontal', 'split-screen'],
  'swiss-precision': ['swiss-grid', 'editorial', 'asymmetrical', 'bento'],
  'retro-futurism': ['radial', 'horizontal', 'split-screen', 'procedural'],
  'bio-mechanical': ['procedural', 'organic', 'layered', 'infinite-canvas'],
  'minimalist-zen': ['floating', 'story-driven', 'vertical', 'gallery'],
  'maximalist-chaos': ['masonry', 'procedural', 'asymmetrical', 'infinite-canvas'],
  'architectural': ['architectural', 'swiss-grid', 'split-screen', 'gallery'],
  'editorial': ['editorial', 'magazine', 'swiss-grid', 'story-driven'],
  'cinematic': ['cinematic', 'horizontal', 'layered', 'story-driven'],
  'abstract-geometric': ['radial', 'asymmetrical', 'procedural', 'bento'],
  'natural-elements': ['organic', 'story-driven', 'floating', 'masonry'],
  'digital-glitch': ['procedural', 'asymmetrical', 'layered', 'infinite-canvas'],
};

const LAYOUT_NAVIGATIONS: Record<LayoutSystem, NavigationStyle[]> = {
  'editorial': ['minimal', 'hidden', 'contextual'],
  'swiss-grid': ['minimal', 'bottom', 'floating'],
  'magazine': ['sidebar', 'hidden', 'contextual'],
  'architectural': ['minimal', 'floating', 'integrated'],
  'gallery': ['hidden', 'floating', 'gesture'],
  'asymmetrical': ['floating', 'contextual', 'radial'],
  'radial': ['radial', 'floating', 'hidden'],
  'story-driven': ['scroll-based', 'hidden', 'contextual'],
  'horizontal': ['floating', 'bottom', 'gesture'],
  'vertical': ['minimal', 'sidebar', 'contextual'],
  'hybrid': ['floating', 'contextual', 'command-palette'],
  'infinite-canvas': ['command-palette', 'gesture', 'floating'],
  'procedural': ['contextual', 'floating', 'radial'],
  'floating': ['floating', 'hidden', 'gesture'],
  'organic': ['hidden', 'contextual', 'floating'],
  'cinematic': ['hidden', 'minimal', 'scroll-based'],
  'bento': ['minimal', 'floating', 'bottom'],
  'masonry': ['floating', 'minimal', 'hidden'],
  'split-screen': ['integrated', 'floating', 'minimal'],
  'layered': ['floating', 'hidden', 'contextual'],
};

const LAYOUT_SECTION_PATTERNS: Record<LayoutSystem, SectionType[][]> = {
  'editorial': [
    ['statement', 'showcase', 'story', 'gallery', 'cta'],
    ['hero', 'split', 'timeline', 'testimonials', 'contact'],
    ['immersive', 'features', 'comparison', 'products', 'cta'],
  ],
  'swiss-grid': [
    ['hero', 'stats', 'features', 'showcase', 'contact'],
    ['statement', 'products', 'process', 'team', 'cta'],
    ['showcase', 'comparison', 'testimonials', 'features', 'cta'],
  ],
  'magazine': [
    ['hero', 'gallery', 'story', 'split', 'cta'],
    ['immersive', 'showcase', 'timeline', 'team', 'contact'],
    ['statement', 'features', 'gallery', 'testimonials', 'cta'],
  ],
  'architectural': [
    ['immersive', 'split', 'showcase', 'process', 'contact'],
    ['hero', 'features', 'gallery', 'stats', 'cta'],
    ['fullscreen', 'statement', 'products', 'team', 'cta'],
  ],
  'gallery': [
    ['fullscreen', 'gallery', 'showcase', 'cta'],
    ['immersive', 'floating', 'gallery', 'contact'],
    ['hero', 'gallery', 'testimonials', 'cta'],
  ],
  'asymmetrical': [
    ['floating', 'split', 'layered', 'showcase', 'cta'],
    ['hero', 'features', 'floating', 'stats', 'contact'],
    ['statement', 'layered', 'gallery', 'testimonials', 'cta'],
  ],
  'radial': [
    ['immersive', 'features', 'showcase', 'cta'],
    ['hero', 'stats', 'products', 'contact'],
    ['fullscreen', 'process', 'team', 'cta'],
  ],
  'story-driven': [
    ['immersive', 'story', 'story', 'story', 'cta'],
    ['hero', 'timeline', 'showcase', 'testimonials', 'contact'],
    ['statement', 'story', 'gallery', 'story', 'cta'],
  ],
  'horizontal': [
    ['fullscreen', 'showcase', 'features', 'cta'],
    ['immersive', 'products', 'gallery', 'contact'],
    ['hero', 'split', 'testimonials', 'cta'],
  ],
  'vertical': [
    ['hero', 'features', 'showcase', 'testimonials', 'cta'],
    ['statement', 'process', 'products', 'team', 'contact'],
    ['immersive', 'stats', 'gallery', 'features', 'cta'],
  ],
  'hybrid': [
    ['hero', 'split', 'features', 'gallery', 'cta'],
    ['immersive', 'showcase', 'comparison', 'testimonials', 'contact'],
    ['fullscreen', 'products', 'timeline', 'team', 'cta'],
  ],
  'infinite-canvas': [
    ['immersive', 'floating', 'floating', 'cta'],
    ['fullscreen', 'layered', 'showcase', 'contact'],
    ['hero', 'floating', 'gallery', 'cta'],
  ],
  'procedural': [
    ['hero', 'features', 'showcase', 'stats', 'cta'],
    ['immersive', 'products', 'process', 'testimonials', 'contact'],
    ['statement', 'comparison', 'gallery', 'team', 'cta'],
  ],
  'floating': [
    ['fullscreen', 'floating', 'showcase', 'cta'],
    ['immersive', 'floating', 'gallery', 'contact'],
    ['hero', 'floating', 'testimonials', 'cta'],
  ],
  'organic': [
    ['hero', 'story', 'showcase', 'testimonials', 'cta'],
    ['immersive', 'features', 'gallery', 'team', 'contact'],
    ['statement', 'process', 'products', 'stats', 'cta'],
  ],
  'cinematic': [
    ['fullscreen', 'immersive', 'showcase', 'cta'],
    ['immersive', 'story', 'gallery', 'contact'],
    ['fullscreen', 'split', 'testimonials', 'cta'],
  ],
  'bento': [
    ['hero', 'features', 'stats', 'showcase', 'cta'],
    ['statement', 'products', 'comparison', 'team', 'contact'],
    ['showcase', 'features', 'testimonials', 'process', 'cta'],
  ],
  'masonry': [
    ['hero', 'gallery', 'features', 'testimonials', 'cta'],
    ['immersive', 'products', 'showcase', 'team', 'contact'],
    ['statement', 'gallery', 'stats', 'features', 'cta'],
  ],
  'split-screen': [
    ['split', 'split', 'showcase', 'cta'],
    ['hero', 'split', 'features', 'contact'],
    ['immersive', 'split', 'testimonials', 'cta'],
  ],
  'layered': [
    ['immersive', 'layered', 'showcase', 'cta'],
    ['fullscreen', 'layered', 'features', 'contact'],
    ['hero', 'layered', 'gallery', 'cta'],
  ],
};

export function generateLayout(
  seed: SeedState,
  brand: Brand,
  creative: CreativeDirection
): LayoutBlueprint {
  const { pick } = seed;

  const conceptLayouts = CONCEPT_LAYOUTS[creative.visualConcept] || ['swiss-grid', 'editorial', 'bento'];
  const system = pick(conceptLayouts);

  const layoutNavigations = LAYOUT_NAVIGATIONS[system] || ['minimal', 'floating'];
  const navigation = pick(layoutNavigations);

  const sectionPatterns = LAYOUT_SECTION_PATTERNS[system] || [['hero', 'features', 'cta']];
  const chosenPattern = pick(sectionPatterns);

  const sections: SectionBlueprint[] = chosenPattern.map((type, index) => {
    const sectionSeed = createSeedState(combineSeed(seed.seed, 'section', String(index)));
    return generateSection(sectionSeed, type, brand, creative, system, index);
  });

  const grid = generateGrid(seed, system, creative);
  const breakpoints = generateBreakpoints(seed);

  return {
    system,
    navigation,
    sections,
    grid,
    breakpoints,
  };
}

function generateSection(
  seed: SeedState,
  type: SectionType,
  brand: Brand,
  creative: CreativeDirection,
  layout: LayoutSystem,
  _index: number
): SectionBlueprint {
  const { uuid } = seed;

  const sectionLayout = generateSectionLayout(seed, type, layout);
  const content = generateSectionContent(seed, type, brand);
  const animation = generateSectionAnimation(seed, type, creative);
  const interaction = generateSectionInteraction(seed, type, creative);

  return {
    id: uuid(),
    type,
    layout: sectionLayout,
    content,
    animation,
    interaction,
  };
}

function generateSectionLayout(
  seed: SeedState,
  type: SectionType,
  _layoutSystem: LayoutSystem
): SectionLayout {
  const { pick, rangeInt } = seed;

  const configs: Record<string, Partial<SectionLayout>> = {
    hero: { columns: 1, rows: 1, padding: 0, alignment: 'center' },
    fullscreen: { columns: 1, rows: 1, padding: 0, alignment: 'center' },
    immersive: { columns: 1, rows: 1, padding: 0, alignment: 'center' },
    statement: { columns: 1, rows: 1, padding: 120, alignment: 'center' },
    split: { columns: 2, rows: 1, gap: 40, padding: 80, alignment: 'stretch' },
    features: { columns: pick([2, 3, 4]), rows: 1, gap: 32, padding: 80, alignment: 'start' },
    showcase: { columns: 1, rows: 1, padding: 80, alignment: 'center' },
    gallery: { columns: pick([2, 3, 4]), rows: 2, gap: 16, padding: 40, alignment: 'stretch' },
    story: { columns: 1, rows: 1, padding: 100, alignment: 'center' },
    stats: { columns: pick([3, 4, 5]), rows: 1, gap: 40, padding: 80, alignment: 'center' },
    products: { columns: pick([2, 3]), rows: 1, gap: 32, padding: 80, alignment: 'stretch' },
    testimonials: { columns: pick([1, 2, 3]), rows: 1, gap: 32, padding: 80, alignment: 'center' },
    team: { columns: pick([3, 4, 5]), rows: 1, gap: 24, padding: 80, alignment: 'stretch' },
    process: { columns: pick([3, 4, 5]), rows: 1, gap: 40, padding: 80, alignment: 'center' },
    timeline: { columns: 1, rows: 1, padding: 80, alignment: 'start' },
    comparison: { columns: pick([2, 3]), rows: 1, gap: 24, padding: 80, alignment: 'stretch' },
    cta: { columns: 1, rows: 1, padding: 100, alignment: 'center' },
    contact: { columns: 2, rows: 1, gap: 60, padding: 100, alignment: 'start' },
    floating: { columns: 1, rows: 1, padding: 60, alignment: 'center', distribution: 'organic' },
    layered: { columns: 1, rows: 1, padding: 40, alignment: 'center' },
  };

  const base = configs[type] || { columns: 1, rows: 1, padding: 80, alignment: 'center' };

  return {
    columns: base.columns || 1,
    rows: base.rows || 1,
    gap: base.gap || rangeInt(16, 48),
    padding: base.padding || rangeInt(60, 120),
    alignment: (base.alignment as SectionLayout['alignment']) || 'center',
    distribution: (base.distribution as SectionLayout['distribution']) || 'even',
  };
}

function generateSectionContent(
  seed: SeedState,
  type: SectionType,
  brand: Brand
): SectionContent {
  const { pick } = seed;

  const headlines: Record<string, string[]> = {
    hero: [brand.tagline, `${brand.name}`, 'Welcome to the future'],
    statement: [brand.mission, brand.tagline, `Why ${brand.name}?`],
    features: ['What we offer', 'Built for you', 'Features', 'Capabilities'],
    showcase: ['See it in action', 'Our work', 'Featured', 'Showcase'],
    products: ['Our products', 'Solutions', 'What we build'],
    testimonials: ['What people say', 'Trusted by', 'Reviews'],
    stats: ['By the numbers', 'Our impact', 'Results'],
    team: ['Meet the team', 'The people', 'Who we are'],
    cta: ['Get started', 'Join us', 'Ready?', 'Let\'s build'],
    contact: ['Get in touch', 'Contact', 'Say hello'],
    story: [brand.story.slice(0, 100), 'Our story', 'The journey'],
  };

  const typeHeadlines = headlines[type] || [brand.name];
  const headline = pick(typeHeadlines);

  const subheadlines: Record<string, string[]> = {
    hero: [brand.mission, `${brand.targetAudience} trust us.`],
    statement: ['We believe in doing things differently.', brand.values.slice(0, 3).join('. ') + '.'],
    features: ['Everything you need to succeed.', 'Built with care.'],
    products: ['Solutions that scale with you.', 'Find your perfect fit.'],
    cta: ['Start your journey today.', 'The future is waiting.'],
  };

  const typeSubheadlines = subheadlines[type] || [brand.mission];
  const subheadline = pick(typeSubheadlines);

  return {
    headline,
    subheadline,
    body: type === 'story' ? brand.story : undefined,
    items: type === 'features' ? brand.products[0]?.features.map(f => ({
      title: f.split(' ').slice(0, 3).join(' '),
      description: f,
    })) : undefined,
  };
}

function generateSectionAnimation(
  seed: SeedState,
  type: SectionType,
  creative: CreativeDirection
): SectionAnimation {
  const { pick, range } = seed;

  const entranceTypes: Record<string, ('fade' | 'slide' | 'scale' | 'rotate' | 'blur' | 'clip' | 'morph')[]> = {
    mechanical: ['slide', 'clip', 'scale'],
    organic: ['fade', 'blur', 'morph'],
    liquid: ['morph', 'blur', 'fade'],
    elastic: ['scale', 'slide', 'morph'],
    architectural: ['clip', 'slide', 'fade'],
    dreamlike: ['blur', 'fade', 'morph'],
    'physics-based': ['scale', 'slide', 'rotate'],
    minimal: ['fade', 'blur'],
    'hyper-dynamic': ['scale', 'rotate', 'slide', 'clip'],
    glitch: ['clip', 'morph', 'blur'],
    smooth: ['fade', 'slide', 'blur'],
    snappy: ['clip', 'scale', 'slide'],
    floating: ['fade', 'blur', 'scale'],
    bouncy: ['scale', 'slide', 'morph'],
    rigid: ['clip', 'slide', 'fade'],
  };

  const easings: Record<string, string[]> = {
    mechanical: ['steps(10)', 'linear', 'ease-in-out'],
    organic: ['cubic-bezier(0.34, 1.56, 0.64, 1)', 'ease-out'],
    liquid: ['cubic-bezier(0.4, 0, 0.2, 1)', 'ease-in-out'],
    elastic: ['cubic-bezier(0.68, -0.55, 0.27, 1.55)', 'ease-out'],
    minimal: ['ease-out', 'ease-in-out'],
    snappy: ['cubic-bezier(0.16, 1, 0.3, 1)', 'ease-out'],
  };

  const defaultTypes: ('fade' | 'slide' | 'scale' | 'rotate' | 'blur' | 'clip' | 'morph')[] = ['fade', 'slide', 'blur'];
  const defaultEasings: string[] = ['ease-out', 'ease-in-out'];
  const motionTypes = entranceTypes[creative.mood] || defaultTypes;
  const motionEasings = easings[creative.mood] || defaultEasings;

  return {
    entrance: {
      target: '*',
      type: pick(motionTypes),
      direction: pick(['up', 'down', 'left', 'right']),
      duration: range(0.4, 1.2),
      delay: range(0, 0.3),
      easing: pick(motionEasings),
      stagger: type === 'features' || type === 'gallery' || type === 'team' ? range(0.05, 0.15) : undefined,
    },
  };
}

function generateSectionInteraction(
  seed: SeedState,
  type: SectionType,
  _creative: CreativeDirection
): SectionInteraction {
  const { pick, range, chance } = seed;

  const interactiveTypes = ['features', 'products', 'gallery', 'testimonials', 'team', 'showcase'];
  const isInteractive = interactiveTypes.includes(type);

  return {
    hover: isInteractive ? {
      effect: pick(['scale', 'glow', 'morph', 'magnetic', 'reveal', 'distort']),
      intensity: range(0.5, 1.5),
      duration: range(0.2, 0.5),
      easing: 'ease-out',
    } : undefined,
    parallax: chance(0.4) ? {
      intensity: range(0.1, 0.4),
      direction: pick(['vertical', 'horizontal', 'both']),
    } : undefined,
  };
}

function generateGrid(
  seed: SeedState,
  layout: LayoutSystem,
  _creative: CreativeDirection
): GridDefinition {
  const { rangeInt } = seed;

  const gridConfigs: Record<string, Partial<GridDefinition>> = {
    'swiss-grid': { columns: 12, gutterX: 24, gutterY: 24, marginX: 80 },
    'editorial': { columns: 8, gutterX: 32, gutterY: 40, marginX: 120 },
    'bento': { columns: 6, gutterX: 16, gutterY: 16, marginX: 40 },
    'masonry': { columns: 4, gutterX: 16, gutterY: 16, marginX: 24 },
    'cinematic': { columns: 1, gutterX: 0, gutterY: 0, marginX: 0 },
  };

  const config = gridConfigs[layout] || { columns: 12, gutterX: 24, gutterY: 24, marginX: 60 };

  return {
    columns: config.columns || 12,
    rows: config.rows || 1,
    gutterX: config.gutterX || rangeInt(16, 32),
    gutterY: config.gutterY || rangeInt(16, 32),
    marginX: config.marginX || rangeInt(40, 120),
    marginY: config.marginY || rangeInt(40, 80),
  };
}

function generateBreakpoints(_seed: SeedState): Breakpoints {
  return {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
    wide: 1440,
  };
}
