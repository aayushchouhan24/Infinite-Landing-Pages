/**
 * Experience Generator — Main Entry Point
 *
 * Takes a seed, produces a complete experience blueprint.
 * Every decision is deterministic.
 */

import type { ExperienceBlueprint } from './types';
import { createSeedState, combineSeed } from './seed';
import {
  generateBrand,
  generateCreativeDirection,
  generateColorPalette,
  generateTypography,
  generateLayout,
  generateInteraction,
  generateAnimation,
  generateScene3D,
  generateScroll,
  generateContent,
} from './generators';

export function generateExperience(seed: string): ExperienceBlueprint {
  // Root seed used for global decisions if needed

  const brandSeed = createSeedState(combineSeed(seed, 'brand'));
  const brand = generateBrand(brandSeed);

  const creativeSeed = createSeedState(combineSeed(seed, 'creative'));
  const creative = generateCreativeDirection(creativeSeed, brand);

  const colorSeed = createSeedState(combineSeed(seed, 'color'));
  const colors = generateColorPalette(colorSeed, creative);

  const typographySeed = createSeedState(combineSeed(seed, 'typography'));
  const typography = generateTypography(typographySeed, creative);

  const layoutSeed = createSeedState(combineSeed(seed, 'layout'));
  const layout = generateLayout(layoutSeed, brand, creative);

  const scrollSeed = createSeedState(combineSeed(seed, 'scroll'));
  const scroll = generateScroll(scrollSeed, creative, layout);

  const interactionSeed = createSeedState(combineSeed(seed, 'interaction'));
  const interaction = generateInteraction(interactionSeed, creative);

  const animationSeed = createSeedState(combineSeed(seed, 'animation'));
  const animation = generateAnimation(animationSeed, creative, layout);

  const scene3dSeed = createSeedState(combineSeed(seed, 'scene3d'));
  const scene3d = generateScene3D(scene3dSeed, brand, creative, colors);

  const contentSeed = createSeedState(combineSeed(seed, 'content'));
  const content = generateContent(contentSeed, brand, creative, layout);

  return {
    meta: {
      seed,
      version: '1.0.0',
      generatedAt: new Date().toISOString(),
    },
    brand,
    creative,
    colors,
    typography,
    layout,
    scroll,
    interaction,
    animation,
    scene3d,
    shaders: [],
    assets: {
      images: [],
      models: [],
      textures: [],
      fonts: [
        {
          id: 'heading',
          family: typography.headingFont,
          weights: [typography.headingWeight],
          source: 'google',
        },
        {
          id: 'body',
          family: typography.bodyFont,
          weights: [typography.bodyWeight],
          source: 'google',
        },
      ],
      videos: [],
    },
    content,
    performance: {
      targetFPS: 60,
      maxTextureSize: 2048,
      maxPolyCount: 100000,
      maxFileSize: 5000000,
      lazyLoadThreshold: 0.1,
      lod: true,
    },
  };
}

export function serializeBlueprint(blueprint: ExperienceBlueprint): string {
  return JSON.stringify(blueprint, null, 2);
}

export function deserializeBlueprint(json: string): ExperienceBlueprint {
  return JSON.parse(json) as ExperienceBlueprint;
}
