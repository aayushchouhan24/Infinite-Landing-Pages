/**
 * Creative Direction Generator
 *
 * Generates the visual and experiential identity.
 * This is where we define the WORLD, not just colors.
 */

import type {
  SeedState,
  Brand,
  CreativeDirection,
  Mood,
  VisualConcept,
  ColorStrategy,
  TypographyStrategy,
  SpaceStrategy,
  TextureStrategy,
  LightingStrategy,
  ColorPalette,
  Typography,
  TypefaceCategory,
} from '../types';

const INDUSTRY_MOODS: Record<string, Mood[]> = {
  technology: ['futuristic', 'bold', 'minimal', 'intense', 'polished'],
  finance: ['polished', 'calm', 'bold', 'minimal', 'serene'],
  healthcare: ['calm', 'serene', 'minimal', 'joyful', 'polished'],
  ecommerce: ['joyful', 'bold', 'energetic', 'polished', 'minimal'],
  creative: ['experimental', 'bold', 'chaotic', 'dreamy', 'mysterious'],
  education: ['calm', 'joyful', 'minimal', 'serene', 'polished'],
  travel: ['dreamy', 'energetic', 'joyful', 'serene', 'mysterious'],
  food: ['joyful', 'energetic', 'bold', 'calm', 'polished'],
  fashion: ['bold', 'minimal', 'mysterious', 'polished', 'raw'],
  entertainment: ['energetic', 'bold', 'chaotic', 'joyful', 'intense'],
  architecture: ['minimal', 'bold', 'serene', 'polished', 'raw'],
  automotive: ['bold', 'futuristic', 'intense', 'polished', 'minimal'],
  energy: ['futuristic', 'bold', 'calm', 'serene', 'polished'],
  'real-estate': ['polished', 'calm', 'minimal', 'serene', 'bold'],
  wellness: ['calm', 'serene', 'dreamy', 'joyful', 'minimal'],
  music: ['energetic', 'bold', 'chaotic', 'dreamy', 'raw'],
  gaming: ['intense', 'energetic', 'bold', 'futuristic', 'chaotic'],
  sports: ['energetic', 'bold', 'intense', 'raw', 'polished'],
  media: ['bold', 'minimal', 'polished', 'raw', 'intense'],
  nonprofit: ['joyful', 'calm', 'serene', 'bold', 'dreamy'],
};

const PERSONALITY_CONCEPTS: Record<string, VisualConcept[]> = {
  bold: ['brutalist', 'neo-tokyo', 'maximalist-chaos', 'neon-noir'],
  minimal: ['minimalist-zen', 'swiss-precision', 'architectural', 'glass-morphism'],
  playful: ['paper-craft', 'retro-futurism', 'abstract-geometric', 'organic-growth'],
  sophisticated: ['editorial', 'architectural', 'cinematic', 'glass-morphism'],
  technical: ['swiss-precision', 'digital-glitch', 'abstract-geometric', 'bio-mechanical'],
  organic: ['organic-growth', 'natural-elements', 'minimalist-zen', 'paper-craft'],
  futuristic: ['neo-tokyo', 'cosmic-void', 'liquid-metal', 'digital-glitch'],
  vintage: ['retro-futurism', 'editorial', 'paper-craft', 'cinematic'],
  luxurious: ['glass-morphism', 'crystal-lattice', 'editorial', 'cinematic'],
  rebellious: ['brutalist', 'neon-noir', 'digital-glitch', 'maximalist-chaos'],
  friendly: ['paper-craft', 'organic-growth', 'abstract-geometric', 'retro-futurism'],
  mysterious: ['cosmic-void', 'neon-noir', 'bio-mechanical', 'crystal-lattice'],
  elegant: ['editorial', 'glass-morphism', 'cinematic', 'minimalist-zen'],
  raw: ['brutalist', 'digital-glitch', 'neon-noir', 'bio-mechanical'],
  premium: ['glass-morphism', 'liquid-metal', 'crystal-lattice', 'cinematic'],
};

const CONCEPT_COLOR_STRATEGIES: Record<VisualConcept, ColorStrategy> = {
  'liquid-metal': { mode: 'monochromatic', temperature: 'cool', saturation: 'muted', contrast: 'high' },
  'glass-morphism': { mode: 'analogous', temperature: 'cool', saturation: 'muted', contrast: 'medium' },
  'brutalist': { mode: 'monochromatic', temperature: 'neutral', saturation: 'muted', contrast: 'high' },
  'neo-tokyo': { mode: 'complementary', temperature: 'cool', saturation: 'vibrant', contrast: 'high' },
  'organic-growth': { mode: 'analogous', temperature: 'warm', saturation: 'muted', contrast: 'low' },
  'cosmic-void': { mode: 'split-complementary', temperature: 'cool', saturation: 'vibrant', contrast: 'high' },
  'crystal-lattice': { mode: 'triadic', temperature: 'cool', saturation: 'vibrant', contrast: 'medium' },
  'paper-craft': { mode: 'triadic', temperature: 'warm', saturation: 'muted', contrast: 'medium' },
  'neon-noir': { mode: 'complementary', temperature: 'cool', saturation: 'vibrant', contrast: 'high' },
  'swiss-precision': { mode: 'monochromatic', temperature: 'neutral', saturation: 'muted', contrast: 'high' },
  'retro-futurism': { mode: 'triadic', temperature: 'warm', saturation: 'vibrant', contrast: 'medium' },
  'bio-mechanical': { mode: 'analogous', temperature: 'cool', saturation: 'muted', contrast: 'medium' },
  'minimalist-zen': { mode: 'monochromatic', temperature: 'neutral', saturation: 'muted', contrast: 'low' },
  'maximalist-chaos': { mode: 'triadic', temperature: 'warm', saturation: 'vibrant', contrast: 'high' },
  'architectural': { mode: 'monochromatic', temperature: 'neutral', saturation: 'muted', contrast: 'medium' },
  'editorial': { mode: 'monochromatic', temperature: 'neutral', saturation: 'muted', contrast: 'high' },
  'cinematic': { mode: 'complementary', temperature: 'warm', saturation: 'muted', contrast: 'high' },
  'abstract-geometric': { mode: 'triadic', temperature: 'cool', saturation: 'vibrant', contrast: 'high' },
  'natural-elements': { mode: 'analogous', temperature: 'warm', saturation: 'muted', contrast: 'low' },
  'digital-glitch': { mode: 'complementary', temperature: 'cool', saturation: 'vibrant', contrast: 'high' },
};

const CONCEPT_TYPOGRAPHY: Record<VisualConcept, TypographyStrategy> = {
  'liquid-metal': { headingCategory: 'geometric-sans', bodyCategory: 'neo-grotesque', scale: 'expanded', weight: 'bold', letterSpacing: 'tight', casing: 'normal' },
  'glass-morphism': { headingCategory: 'geometric-sans', bodyCategory: 'humanist-sans', scale: 'standard', weight: 'regular', letterSpacing: 'normal', casing: 'normal' },
  'brutalist': { headingCategory: 'neo-grotesque', bodyCategory: 'monospace', scale: 'dramatic', weight: 'black', letterSpacing: 'tight', casing: 'uppercase' },
  'neo-tokyo': { headingCategory: 'display', bodyCategory: 'neo-grotesque', scale: 'dramatic', weight: 'bold', letterSpacing: 'wide', casing: 'uppercase' },
  'organic-growth': { headingCategory: 'humanist-sans', bodyCategory: 'humanist-sans', scale: 'standard', weight: 'regular', letterSpacing: 'normal', casing: 'normal' },
  'cosmic-void': { headingCategory: 'geometric-sans', bodyCategory: 'geometric-sans', scale: 'expanded', weight: 'light', letterSpacing: 'wide', casing: 'uppercase' },
  'crystal-lattice': { headingCategory: 'geometric-sans', bodyCategory: 'geometric-sans', scale: 'expanded', weight: 'regular', letterSpacing: 'wide', casing: 'normal' },
  'paper-craft': { headingCategory: 'handwritten', bodyCategory: 'humanist-sans', scale: 'standard', weight: 'regular', letterSpacing: 'normal', casing: 'normal' },
  'neon-noir': { headingCategory: 'display', bodyCategory: 'neo-grotesque', scale: 'dramatic', weight: 'bold', letterSpacing: 'tight', casing: 'normal' },
  'swiss-precision': { headingCategory: 'neo-grotesque', bodyCategory: 'neo-grotesque', scale: 'standard', weight: 'bold', letterSpacing: 'normal', casing: 'normal' },
  'retro-futurism': { headingCategory: 'display', bodyCategory: 'geometric-sans', scale: 'expanded', weight: 'bold', letterSpacing: 'wide', casing: 'uppercase' },
  'bio-mechanical': { headingCategory: 'monospace', bodyCategory: 'monospace', scale: 'compact', weight: 'regular', letterSpacing: 'wide', casing: 'normal' },
  'minimalist-zen': { headingCategory: 'humanist-sans', bodyCategory: 'humanist-sans', scale: 'standard', weight: 'light', letterSpacing: 'wide', casing: 'normal' },
  'maximalist-chaos': { headingCategory: 'display', bodyCategory: 'humanist-sans', scale: 'dramatic', weight: 'black', letterSpacing: 'tight', casing: 'mixed' },
  'architectural': { headingCategory: 'geometric-sans', bodyCategory: 'geometric-sans', scale: 'expanded', weight: 'regular', letterSpacing: 'wide', casing: 'uppercase' },
  'editorial': { headingCategory: 'modern-serif', bodyCategory: 'old-style-serif', scale: 'expanded', weight: 'regular', letterSpacing: 'normal', casing: 'normal' },
  'cinematic': { headingCategory: 'modern-serif', bodyCategory: 'humanist-sans', scale: 'dramatic', weight: 'light', letterSpacing: 'wide', casing: 'normal' },
  'abstract-geometric': { headingCategory: 'geometric-sans', bodyCategory: 'geometric-sans', scale: 'standard', weight: 'bold', letterSpacing: 'normal', casing: 'normal' },
  'natural-elements': { headingCategory: 'humanist-sans', bodyCategory: 'old-style-serif', scale: 'standard', weight: 'regular', letterSpacing: 'normal', casing: 'normal' },
  'digital-glitch': { headingCategory: 'monospace', bodyCategory: 'monospace', scale: 'compact', weight: 'bold', letterSpacing: 'tight', casing: 'normal' },
};

const FONTS_BY_CATEGORY: Record<TypefaceCategory, string[]> = {
  'geometric-sans': ['Space Grotesk', 'Outfit', 'DM Sans', 'Manrope', 'Plus Jakarta Sans', 'Lexend'],
  'humanist-sans': ['Inter', 'Source Sans 3', 'Open Sans', 'Nunito', 'Lato', 'Work Sans'],
  'neo-grotesque': ['Helvetica Neue', 'Aktiv Grotesk', 'Suisse Int\'l', 'Neue Haas Grotesk', 'SF Pro'],
  'slab-serif': ['Roboto Slab', 'Zilla Slab', 'Rowan', 'Clarendon', 'Rockwell'],
  'old-style-serif': ['Garamond', 'Palatino', 'Libre Baskerville', 'Merriweather', 'Playfair Display'],
  'modern-serif': ['Bodoni', 'Didot', 'Noto Serif Display', 'Fraunces', 'Editorial New'],
  'display': ['Bebas Neue', 'Anton', 'Oswald', 'Archivo Black', 'League Gothic', 'Saira'],
  'monospace': ['JetBrains Mono', 'Fira Code', 'IBM Plex Mono', 'Space Mono', 'Roboto Mono'],
  'handwritten': ['Caveat', 'Kalam', 'Indie Flower', 'Patrick Hand', 'Shadows Into Light'],
  'experimental': ['Clash Display', 'Cabinet Grotesk', 'General Sans', 'Satoshi', 'Switzer'],
};

export function generateCreativeDirection(seed: SeedState, brand: Brand): CreativeDirection {
  const { pick, range } = seed;

  const industryMoods = INDUSTRY_MOODS[brand.industry] || INDUSTRY_MOODS.technology!;
  const mood = pick(industryMoods);

  const personalityConcepts = PERSONALITY_CONCEPTS[brand.personality] || PERSONALITY_CONCEPTS.bold!;
  const visualConcept = pick(personalityConcepts);

  const colorStrategy = CONCEPT_COLOR_STRATEGIES[visualConcept]!;
  const typographyStrategy = CONCEPT_TYPOGRAPHY[visualConcept]!;

  const spaceStrategy: SpaceStrategy = {
    density: pick(['compact', 'comfortable', 'spacious', 'expansive']),
    rhythm: pick(['regular', 'syncopated', 'chaotic']),
    whitespace: pick(['minimal', 'balanced', 'generous', 'extreme']),
  };

  const textureStrategy: TextureStrategy = {
    primary: pick(['smooth', 'grain', 'noise', 'pattern', 'organic']),
    intensity: range(0.02, 0.15),
    blend: pick(['overlay', 'multiply', 'screen', 'soft-light']),
  };

  const lightingStrategy: LightingStrategy = {
    style: pick(['flat', 'dramatic', 'soft', 'neon', 'natural', 'studio']),
    direction: pick(['top', 'side', 'back', 'multi', 'ambient']),
    intensity: range(0.6, 1.4),
    shadows: pick(['none', 'soft', 'hard', 'dramatic']),
  };

  const references = generateReferences(visualConcept, brand.industry);

  return {
    mood,
    visualConcept,
    colorStrategy,
    typographyStrategy,
    spaceStrategy,
    textureStrategy,
    lightingStrategy,
    references,
  };
}

function generateReferences(concept: VisualConcept, _industry: string): string[] {
  const conceptReferences: Record<string, string[]> = {
    'liquid-metal': ['Apple', 'Nothing', 'Tesla'],
    'glass-morphism': ['Linear', 'Raycast', 'Arc Browser'],
    'brutalist': ['Bloomberg', 'Balenciaga', 'Ssense'],
    'neo-tokyo': ['Akira', 'CD Projekt', 'Cyberpunk'],
    'organic-growth': ['Patagonia', 'Aesop', 'Seedlip'],
    'cosmic-void': ['SpaceX', 'NASA', 'Interstellar'],
    'crystal-lattice': ['Swarovski', 'Tiffany', 'Cartier'],
    'paper-craft': ['Mailchimp', 'Dropbox Paper', 'Notion'],
    'neon-noir': ['Blade Runner', 'Atari', 'Synthwave'],
    'swiss-precision': ['Braun', 'Dieter Rams', 'Muji'],
    'retro-futurism': ['NASA 70s', 'Atari', 'Stranger Things'],
    'bio-mechanical': ['HR Giger', 'Prometheus', 'Alien'],
    'minimalist-zen': ['Muji', 'Apple', 'Aesop'],
    'maximalist-chaos': ['Gucci', 'Balenciaga', 'Vetements'],
    'architectural': ['Zaha Hadid', 'Foster + Partners', 'Bjarke Ingels'],
    'editorial': ['New York Times', 'Bloomberg', 'The Outline'],
    'cinematic': ['A24', 'Netflix', 'HBO'],
    'abstract-geometric': ['Bauhaus', 'Kandinsky', 'Mondrian'],
    'natural-elements': ['Patagonia', 'REI', 'The North Face'],
    'digital-glitch': ['Aphex Twin', 'Arca', 'Death Grips'],
  };

  return conceptReferences[concept] || ['Apple', 'Linear', 'Stripe'];
}

export function generateColorPalette(seed: SeedState, creative: CreativeDirection): ColorPalette {
  const { range, pick, chance } = seed;
  const { colorStrategy } = creative;

  let hue = range(0, 360);
  const satBase = colorStrategy.saturation === 'vibrant' ? range(60, 90) :
                  colorStrategy.saturation === 'muted' ? range(20, 50) : range(40, 70);
  const lightBase = colorStrategy.contrast === 'high' ? 50 : colorStrategy.contrast === 'low' ? 60 : 55;

  const isDark = chance(0.7);

  const hsl = (h: number, s: number, l: number) =>
    `hsl(${Math.round(h % 360)}, ${Math.round(s)}%, ${Math.round(l)}%)`;

  let primaryHue = hue;
  let secondaryHue: number;
  let accentHue: number;

  switch (colorStrategy.mode) {
    case 'complementary':
      secondaryHue = (hue + 180) % 360;
      accentHue = (hue + 150) % 360;
      break;
    case 'triadic':
      secondaryHue = (hue + 120) % 360;
      accentHue = (hue + 240) % 360;
      break;
    case 'analogous':
      secondaryHue = (hue + 30) % 360;
      accentHue = (hue + 60) % 360;
      break;
    case 'split-complementary':
      secondaryHue = (hue + 150) % 360;
      accentHue = (hue + 210) % 360;
      break;
    default:
      secondaryHue = hue;
      accentHue = hue;
  }

  if (colorStrategy.temperature === 'warm') {
    primaryHue = range(0, 60);
  } else if (colorStrategy.temperature === 'cool') {
    primaryHue = range(180, 280);
  }

  const background = isDark ? hsl(primaryHue, satBase * 0.3, 8) : hsl(primaryHue, satBase * 0.1, 98);
  const foreground = isDark ? hsl(primaryHue, satBase * 0.1, 95) : hsl(primaryHue, satBase * 0.3, 10);
  const primary = hsl(primaryHue, satBase, lightBase);
  const secondary = hsl(secondaryHue, satBase * 0.8, lightBase);
  const accent = hsl(accentHue, satBase * 1.2, lightBase);
  const muted = isDark ? hsl(primaryHue, satBase * 0.2, 25) : hsl(primaryHue, satBase * 0.2, 90);
  const highlight = hsl(accentHue, satBase * 1.3, isDark ? 70 : 45);
  const shadow = isDark ? 'hsla(0, 0%, 0%, 0.5)' : 'hsla(0, 0%, 0%, 0.1)';

  const gradientAngle = pick([0, 45, 90, 135, 180, 225, 270, 315]);

  return {
    background,
    foreground,
    primary,
    secondary,
    accent,
    muted,
    highlight,
    shadow,
    gradient: {
      from: primary,
      via: chance(0.5) ? secondary : undefined,
      to: accent,
      angle: gradientAngle,
    },
  };
}

export function generateTypography(seed: SeedState, creative: CreativeDirection): Typography {
  const { pick, range } = seed;
  const { typographyStrategy } = creative;

  const headingFont = pick(FONTS_BY_CATEGORY[typographyStrategy.headingCategory]!);
  const bodyFont = pick(FONTS_BY_CATEGORY[typographyStrategy.bodyCategory]!);
  const monoFont = pick(FONTS_BY_CATEGORY.monospace!);

  const scaleRatios = {
    compact: 1.125,
    standard: 1.25,
    expanded: 1.333,
    dramatic: 1.5,
  };

  const weights = {
    light: { heading: 300, body: 300 },
    regular: { heading: 500, body: 400 },
    bold: { heading: 700, body: 400 },
    black: { heading: 900, body: 500 },
  };

  const letterSpacings = {
    tight: -0.02,
    normal: 0,
    wide: 0.05,
    extreme: 0.15,
  };

  return {
    headingFont,
    bodyFont,
    monoFont,
    baseSize: typographyStrategy.scale === 'compact' ? 14 : typographyStrategy.scale === 'dramatic' ? 18 : 16,
    scaleRatio: scaleRatios[typographyStrategy.scale],
    lineHeight: range(1.4, 1.7),
    letterSpacing: letterSpacings[typographyStrategy.letterSpacing],
    headingWeight: weights[typographyStrategy.weight].heading,
    bodyWeight: weights[typographyStrategy.weight].body,
  };
}
