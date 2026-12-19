/**
 * Experience Generator — Main Entry Point
 *
 * Seed → Complete Experience Blueprint
 */

import type { ExperienceBlueprint, ContentPiece, InteractionMapping, TimelineEvent } from './types';
import { selectArchetype, generateDefinition } from './archetypes';
import { generateBrand } from './brand';
import { generateScene } from './scene';

export function createRng(seed: string): () => number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), h | 1);
    h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateExperience(seed: string): ExperienceBlueprint {
  const rng = createRng(seed);

  // 1. Select archetype (determines fundamental experience type)
  const archetype = selectArchetype(rng);

  // 2. Generate full definition (combines all systems)
  const definition = generateDefinition(archetype, rng);

  // 3. Generate brand (real company)
  const brand = generateBrand(rng);

  // 4. Generate scene (3D configuration)
  const scene = generateScene(definition, rng);

  // 5. Generate content (integrated into experience)
  const content = generateContent(definition, brand, rng);

  // 6. Generate interactions (what triggers what)
  const interactions = generateInteractions(definition, rng);

  // 7. Generate timeline (choreographed events)
  const timeline = generateTimeline(definition, rng);

  return {
    seed,
    definition,
    scene,
    brand,
    content,
    interactions,
    timeline,
  };
}

function generateContent(
  definition: ReturnType<typeof generateDefinition>,
  brand: ReturnType<typeof generateBrand>,
  rng: () => number
): ContentPiece[] {
  const content: ContentPiece[] = [];
  const { archetype, typography, rendering } = definition;

  // Placement strategy based on rendering approach
  const primaryPlacement = rendering === 'webgl-primary' ? 'integrated' :
                           rendering === 'layered' ? 'overlay' : 'overlay';

  // Headline
  content.push({
    id: 'headline',
    type: 'headline',
    text: brand.name,
    placement: typography === 'integrated' ? 'scene' : primaryPlacement,
    position: typography === 'integrated' ? [0, 2, 0] : undefined,
  });

  // Tagline
  content.push({
    id: 'tagline',
    type: 'body',
    text: brand.tagline,
    placement: primaryPlacement,
    trigger: archetype === 'cinematic' ? 'scroll-10' : undefined,
  });

  // CTA
  if (archetype !== 'installation' && archetype !== 'playground') {
    content.push({
      id: 'cta',
      type: 'cta',
      text: ['Explore', 'Enter', 'Begin', 'Discover'][Math.floor(rng() * 4)]!,
      placement: 'overlay',
      trigger: archetype === 'narrative' ? 'scroll-30' : undefined,
    });
  }

  // Product/Story content for certain archetypes
  if (archetype === 'editorial' || archetype === 'narrative') {
    content.push({
      id: 'story',
      type: 'body',
      text: brand.story,
      placement: 'overlay',
      trigger: 'scroll-50',
    });

    if (brand.products[0]) {
      content.push({
        id: 'product',
        type: 'body',
        text: brand.products[0].description,
        placement: 'overlay',
        trigger: 'scroll-70',
      });
    }
  }

  return content;
}

function generateInteractions(
  definition: ReturnType<typeof generateDefinition>,
  _rng: () => number
): InteractionMapping[] {
  const interactions: InteractionMapping[] = [];
  const { interaction, camera } = definition;

  // Scroll interactions
  if (interaction === 'scroll-driven') {
    if (camera === 'dolly' || camera === 'rail') {
      interactions.push({
        trigger: 'scroll',
        action: 'camera-move',
        target: 'camera',
        params: { axis: 'z', range: [-5, -30] },
      });
    }

    interactions.push({
      trigger: 'scroll',
      action: 'reveal',
      target: 'content',
    });
  }

  // Hover interactions
  if (interaction === 'hover-react' || interaction === 'proximity') {
    interactions.push({
      trigger: 'pointer-move',
      action: 'influence',
      target: 'objects',
      params: { radius: 3, strength: 0.5 },
    });
  }

  // Physics interactions
  if (interaction === 'physics-play') {
    interactions.push({
      trigger: 'click',
      action: 'impulse',
      target: 'objects',
      params: { force: 5 },
    });
  }

  // Drag interactions
  if (interaction === 'drag-explore') {
    interactions.push({
      trigger: 'drag',
      action: 'rotate-scene',
      target: 'scene',
    });
  }

  return interactions;
}

function generateTimeline(
  definition: ReturnType<typeof generateDefinition>,
  _rng: () => number
): TimelineEvent[] {
  const timeline: TimelineEvent[] = [];
  const { archetype, motion } = definition;

  // Entrance animations
  timeline.push({
    time: 0,
    action: 'fade-in',
    target: 'scene',
    params: { duration: 1.5 },
  });

  timeline.push({
    time: 0.5,
    action: 'animate-in',
    target: 'headline',
    params: { type: motion, duration: 1 },
  });

  if (archetype === 'cinematic' || archetype === 'performance') {
    timeline.push({
      time: 2,
      action: 'camera-move',
      target: 'camera',
      params: { to: [0, 0, 10], duration: 3 },
    });
  }

  if (archetype === 'installation') {
    timeline.push({
      time: 1,
      action: 'start-interaction',
      target: 'installation',
    });
  }

  return timeline;
}
