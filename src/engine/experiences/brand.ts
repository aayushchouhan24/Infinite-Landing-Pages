/**
 * Brand Generator
 *
 * Creates believable companies that feel real.
 */

import type { Brand, Product } from './types';

const INDUSTRIES = [
  'Spatial Computing', 'Biotech', 'Quantum Systems', 'Neural Interfaces',
  'Climate Tech', 'Synthetic Biology', 'Autonomous Systems', 'Energy Storage',
  'Digital Fashion', 'Generative Design', 'Sound Design', 'Material Science',
  'Robotics', 'Space Systems', 'Vertical Farming', 'Carbon Capture',
];

const NAME_PARTS = {
  prefixes: ['Neo', 'Meta', 'Hyper', 'Ultra', 'Proto', 'Aero', 'Helio', 'Omni'],
  roots: ['flux', 'core', 'wave', 'sync', 'link', 'grid', 'node', 'pulse'],
  words: ['Orbit', 'Signal', 'Vector', 'Cipher', 'Origin', 'Vertex', 'Prism', 'Echo', 'Forge', 'Atlas', 'Nimbus', 'Zenith', 'Apex', 'Helix', 'Nova'],
};

const TAGLINES = [
  'Build the future',
  'Beyond limits',
  'Where vision meets reality',
  'Redefining possible',
  'Simple. Powerful. Human.',
  'The future of everything',
  'Design without compromise',
  'Innovation unleashed',
];

const STORIES = [
  'Founded with a simple belief: technology should feel invisible.',
  'We started because the status quo wasn\'t good enough.',
  'Born from a decade of research and one big question.',
  'What began as an idea became a movement.',
];

const PERSONALITIES: string[][] = [
  ['bold', 'technical', 'visionary'],
  ['minimal', 'precise', 'refined'],
  ['experimental', 'playful', 'curious'],
  ['warm', 'human', 'accessible'],
  ['futuristic', 'ambitious', 'pioneering'],
];

const VOICES = [
  'Confident and direct.',
  'Warm but precise.',
  'Minimal. Every word earns its place.',
  'Bold and provocative.',
];

export function generateBrand(rng: () => number): Brand {
  const pick = <T>(arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)]!;
  const shuffle = <T>(arr: readonly T[]): T[] => [...arr].sort(() => rng() - 0.5);

  // Generate name
  const nameStyle = Math.floor(rng() * 4);
  let name: string;
  const shuffledWords = shuffle(NAME_PARTS.words);
  const shuffledPrefixes = shuffle(NAME_PARTS.prefixes);
  const shuffledRoots = shuffle(NAME_PARTS.roots);

  switch (nameStyle) {
    case 0:
      name = shuffledWords[0]!;
      break;
    case 1:
      name = shuffledPrefixes[0]! + shuffledRoots[0]!;
      break;
    case 2:
      name = shuffledWords[0]! + ' ' + shuffledWords[1]!;
      break;
    default:
      name = shuffledPrefixes[0]! + shuffledWords[0]!.toLowerCase();
  }

  const products: Product[] = [];
  const productCount = 1 + Math.floor(rng() * 2);
  for (let i = 0; i < productCount; i++) {
    products.push(generateProduct(rng, name));
  }

  return {
    name,
    tagline: pick(TAGLINES),
    story: pick(STORIES),
    industry: pick(INDUSTRIES),
    personality: pick(PERSONALITIES),
    products,
    voice: pick(VOICES),
  };
}

function generateProduct(rng: () => number, brandName: string): Product {
  const pick = <T>(arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)]!;

  const suffixes = ['Platform', 'Engine', 'System', 'Suite', 'Hub', 'Cloud', 'Pro', 'Studio'];
  const descriptions = [
    'Our flagship platform for teams who demand excellence.',
    'Everything you need, nothing you don\'t.',
    'Built for the way you actually work.',
    'Power without complexity.',
  ];
  const allFeatures = [
    'Real-time collaboration', 'AI-powered insights', 'Custom workflows',
    'Enterprise security', 'Infinite scalability', 'API-first architecture',
  ];

  const suffix = pick(suffixes);
  const name = `${brandName} ${suffix}`;
  const features = [...allFeatures].sort(() => rng() - 0.5).slice(0, 3 + Math.floor(rng() * 2));

  return {
    name,
    description: pick(descriptions),
    features,
  };
}
