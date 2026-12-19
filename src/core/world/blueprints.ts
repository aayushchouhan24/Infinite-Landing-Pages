/**
 * World Blueprints — 100 composable world templates
 *
 * Each blueprint defines a coherent visual identity that can be
 * deterministically generated. Blueprints combine:
 * - Visual Theme (atmosphere, mood)
 * - Shader Effect (primary visual)
 * - Interaction Model (cursor behavior)
 * - Content Style (typography treatment)
 * - Motion Language (animation character)
 */

export interface WorldBlueprint {
  readonly id: string;
  readonly name: string;
  readonly category: BlueprintCategory;
  readonly theme: VisualTheme;
  readonly shader: ShaderType;
  readonly interaction: InteractionModel;
  readonly contentStyle: ContentStyle;
  readonly motion: MotionLanguage;
  readonly postFx: PostFxPreset;
  readonly palette: PalettePreset;
  readonly audio: AudioMood;
}

export type BlueprintCategory =
  | 'fluid'
  | 'cosmic'
  | 'nature'
  | 'geometric'
  | 'digital'
  | 'material'
  | 'surreal'
  | 'minimal'
  | 'maximal'
  | 'retro';

export type VisualTheme =
  | 'dark-void'
  | 'light-ethereal'
  | 'neon-cyber'
  | 'warm-organic'
  | 'cold-clinical'
  | 'dreamy-soft'
  | 'harsh-contrast'
  | 'monochrome'
  | 'chromatic'
  | 'pastel'
  | 'deep-saturated'
  | 'metallic'
  | 'glass'
  | 'paper'
  | 'liquid';

export type ShaderType =
  | 'liquid-chrome'
  | 'aurora'
  | 'gravity-well'
  | 'particle-field'
  | 'neural-network'
  | 'crystal-cave'
  | 'noise-flow'
  | 'voronoi'
  | 'ray-march'
  | 'fractal'
  | 'waves'
  | 'smoke'
  | 'fire'
  | 'water'
  | 'clouds'
  | 'stars'
  | 'grid-distort'
  | 'blob'
  | 'gradient-mesh'
  | 'none';

export type InteractionModel =
  | 'gravity-attract'
  | 'gravity-repel'
  | 'ripple'
  | 'distort'
  | 'light-source'
  | 'trail'
  | 'magnetic'
  | 'vortex'
  | 'blob-follow'
  | 'parallax-depth'
  | 'tilt-3d'
  | 'elastic'
  | 'none';

export type ContentStyle =
  | 'floating-3d'
  | 'embedded-world'
  | 'morphing-text'
  | 'particle-text'
  | 'liquid-text'
  | 'glitch-text'
  | 'reveal-scroll'
  | 'typewriter'
  | 'split-chars'
  | 'wave-text'
  | 'classic-overlay';

export type MotionLanguage =
  | 'slow-drift'
  | 'gentle-pulse'
  | 'energetic-bounce'
  | 'smooth-flow'
  | 'sharp-snap'
  | 'elastic-spring'
  | 'cinematic-ease'
  | 'mechanical-tick'
  | 'organic-breathe'
  | 'chaotic-glitch';

export type PostFxPreset =
  | 'cinematic-bloom'
  | 'subtle-glow'
  | 'harsh-contrast'
  | 'dreamy-blur'
  | 'chromatic-split'
  | 'film-grain'
  | 'scanlines'
  | 'glitch-heavy'
  | 'clean'
  | 'vintage';

export type PalettePreset =
  | 'midnight-blue'
  | 'sunset-warm'
  | 'forest-green'
  | 'cyber-pink'
  | 'ocean-deep'
  | 'arctic-white'
  | 'volcanic-red'
  | 'royal-purple'
  | 'golden-hour'
  | 'monochrome-dark'
  | 'monochrome-light'
  | 'rainbow-spectrum'
  | 'earth-tones'
  | 'neon-nights'
  | 'pastel-dream';

export type AudioMood =
  | 'ambient-dark'
  | 'ambient-light'
  | 'electronic-pulse'
  | 'organic-nature'
  | 'mechanical-industrial'
  | 'ethereal-pads'
  | 'silence';

export const WORLD_BLUEPRINTS: readonly WorldBlueprint[] = [
  // === FLUID WORLDS (1-15) ===
  { id: 'liquid-chrome-dark', name: 'Liquid Chrome', category: 'fluid', theme: 'dark-void', shader: 'liquid-chrome', interaction: 'distort', contentStyle: 'floating-3d', motion: 'slow-drift', postFx: 'cinematic-bloom', palette: 'midnight-blue', audio: 'ambient-dark' },
  { id: 'mercury-ocean', name: 'Mercury Ocean', category: 'fluid', theme: 'metallic', shader: 'liquid-chrome', interaction: 'ripple', contentStyle: 'embedded-world', motion: 'smooth-flow', postFx: 'subtle-glow', palette: 'monochrome-dark', audio: 'ambient-dark' },
  { id: 'golden-liquid', name: 'Molten Gold', category: 'fluid', theme: 'warm-organic', shader: 'liquid-chrome', interaction: 'gravity-attract', contentStyle: 'floating-3d', motion: 'slow-drift', postFx: 'cinematic-bloom', palette: 'golden-hour', audio: 'ethereal-pads' },
  { id: 'ice-flow', name: 'Frozen Flow', category: 'fluid', theme: 'cold-clinical', shader: 'liquid-chrome', interaction: 'ripple', contentStyle: 'morphing-text', motion: 'gentle-pulse', postFx: 'dreamy-blur', palette: 'arctic-white', audio: 'ambient-light' },
  { id: 'neon-liquid', name: 'Neon Fluid', category: 'fluid', theme: 'neon-cyber', shader: 'liquid-chrome', interaction: 'blob-follow', contentStyle: 'glitch-text', motion: 'energetic-bounce', postFx: 'chromatic-split', palette: 'cyber-pink', audio: 'electronic-pulse' },
  { id: 'oil-slick', name: 'Oil Slick', category: 'fluid', theme: 'chromatic', shader: 'liquid-chrome', interaction: 'distort', contentStyle: 'wave-text', motion: 'smooth-flow', postFx: 'subtle-glow', palette: 'rainbow-spectrum', audio: 'ambient-dark' },
  { id: 'lava-flow', name: 'Lava Flow', category: 'fluid', theme: 'harsh-contrast', shader: 'fire', interaction: 'gravity-attract', contentStyle: 'embedded-world', motion: 'organic-breathe', postFx: 'cinematic-bloom', palette: 'volcanic-red', audio: 'mechanical-industrial' },
  { id: 'silk-wave', name: 'Silk Waves', category: 'fluid', theme: 'dreamy-soft', shader: 'waves', interaction: 'ripple', contentStyle: 'reveal-scroll', motion: 'gentle-pulse', postFx: 'dreamy-blur', palette: 'pastel-dream', audio: 'ethereal-pads' },
  { id: 'ink-water', name: 'Ink in Water', category: 'fluid', theme: 'monochrome', shader: 'smoke', interaction: 'trail', contentStyle: 'particle-text', motion: 'smooth-flow', postFx: 'subtle-glow', palette: 'monochrome-dark', audio: 'ambient-dark' },
  { id: 'plasma-surge', name: 'Plasma Surge', category: 'fluid', theme: 'chromatic', shader: 'noise-flow', interaction: 'magnetic', contentStyle: 'glitch-text', motion: 'chaotic-glitch', postFx: 'chromatic-split', palette: 'neon-nights', audio: 'electronic-pulse' },
  { id: 'honey-drip', name: 'Honey Drip', category: 'fluid', theme: 'warm-organic', shader: 'blob', interaction: 'gravity-attract', contentStyle: 'liquid-text', motion: 'slow-drift', postFx: 'subtle-glow', palette: 'golden-hour', audio: 'ambient-light' },
  { id: 'acid-pool', name: 'Acid Pool', category: 'fluid', theme: 'harsh-contrast', shader: 'liquid-chrome', interaction: 'ripple', contentStyle: 'morphing-text', motion: 'energetic-bounce', postFx: 'glitch-heavy', palette: 'neon-nights', audio: 'electronic-pulse' },
  { id: 'blood-moon', name: 'Blood Moon', category: 'fluid', theme: 'dark-void', shader: 'liquid-chrome', interaction: 'vortex', contentStyle: 'floating-3d', motion: 'organic-breathe', postFx: 'cinematic-bloom', palette: 'volcanic-red', audio: 'ambient-dark' },
  { id: 'pearl-shimmer', name: 'Pearl Shimmer', category: 'fluid', theme: 'light-ethereal', shader: 'gradient-mesh', interaction: 'parallax-depth', contentStyle: 'reveal-scroll', motion: 'gentle-pulse', postFx: 'subtle-glow', palette: 'arctic-white', audio: 'ethereal-pads' },
  { id: 'toxic-waste', name: 'Toxic Waste', category: 'fluid', theme: 'neon-cyber', shader: 'blob', interaction: 'distort', contentStyle: 'glitch-text', motion: 'chaotic-glitch', postFx: 'glitch-heavy', palette: 'forest-green', audio: 'mechanical-industrial' },

  // === COSMIC WORLDS (16-30) ===
  { id: 'black-hole', name: 'Event Horizon', category: 'cosmic', theme: 'dark-void', shader: 'gravity-well', interaction: 'vortex', contentStyle: 'morphing-text', motion: 'slow-drift', postFx: 'cinematic-bloom', palette: 'midnight-blue', audio: 'ambient-dark' },
  { id: 'nebula-dream', name: 'Nebula Dream', category: 'cosmic', theme: 'chromatic', shader: 'aurora', interaction: 'light-source', contentStyle: 'floating-3d', motion: 'gentle-pulse', postFx: 'cinematic-bloom', palette: 'royal-purple', audio: 'ethereal-pads' },
  { id: 'star-field', name: 'Star Field', category: 'cosmic', theme: 'dark-void', shader: 'stars', interaction: 'parallax-depth', contentStyle: 'reveal-scroll', motion: 'slow-drift', postFx: 'subtle-glow', palette: 'midnight-blue', audio: 'ambient-dark' },
  { id: 'solar-flare', name: 'Solar Flare', category: 'cosmic', theme: 'harsh-contrast', shader: 'fire', interaction: 'gravity-attract', contentStyle: 'particle-text', motion: 'energetic-bounce', postFx: 'cinematic-bloom', palette: 'golden-hour', audio: 'mechanical-industrial' },
  { id: 'aurora-borealis', name: 'Aurora Borealis', category: 'cosmic', theme: 'chromatic', shader: 'aurora', interaction: 'trail', contentStyle: 'wave-text', motion: 'smooth-flow', postFx: 'cinematic-bloom', palette: 'forest-green', audio: 'ethereal-pads' },
  { id: 'wormhole', name: 'Wormhole', category: 'cosmic', theme: 'neon-cyber', shader: 'gravity-well', interaction: 'vortex', contentStyle: 'glitch-text', motion: 'chaotic-glitch', postFx: 'chromatic-split', palette: 'cyber-pink', audio: 'electronic-pulse' },
  { id: 'supernova', name: 'Supernova', category: 'cosmic', theme: 'chromatic', shader: 'particle-field', interaction: 'gravity-repel', contentStyle: 'particle-text', motion: 'energetic-bounce', postFx: 'cinematic-bloom', palette: 'rainbow-spectrum', audio: 'mechanical-industrial' },
  { id: 'dark-matter', name: 'Dark Matter', category: 'cosmic', theme: 'dark-void', shader: 'noise-flow', interaction: 'distort', contentStyle: 'morphing-text', motion: 'slow-drift', postFx: 'subtle-glow', palette: 'monochrome-dark', audio: 'ambient-dark' },
  { id: 'pulsar', name: 'Pulsar', category: 'cosmic', theme: 'harsh-contrast', shader: 'ray-march', interaction: 'magnetic', contentStyle: 'glitch-text', motion: 'mechanical-tick', postFx: 'scanlines', palette: 'neon-nights', audio: 'electronic-pulse' },
  { id: 'cosmic-dust', name: 'Cosmic Dust', category: 'cosmic', theme: 'dreamy-soft', shader: 'particle-field', interaction: 'parallax-depth', contentStyle: 'floating-3d', motion: 'gentle-pulse', postFx: 'dreamy-blur', palette: 'pastel-dream', audio: 'ethereal-pads' },
  { id: 'galaxy-spiral', name: 'Galaxy Spiral', category: 'cosmic', theme: 'chromatic', shader: 'voronoi', interaction: 'vortex', contentStyle: 'embedded-world', motion: 'smooth-flow', postFx: 'cinematic-bloom', palette: 'royal-purple', audio: 'ambient-dark' },
  { id: 'meteor-shower', name: 'Meteor Shower', category: 'cosmic', theme: 'dark-void', shader: 'particle-field', interaction: 'parallax-depth', contentStyle: 'reveal-scroll', motion: 'sharp-snap', postFx: 'subtle-glow', palette: 'midnight-blue', audio: 'ambient-dark' },
  { id: 'quasar', name: 'Quasar', category: 'cosmic', theme: 'neon-cyber', shader: 'ray-march', interaction: 'light-source', contentStyle: 'particle-text', motion: 'energetic-bounce', postFx: 'chromatic-split', palette: 'cyber-pink', audio: 'electronic-pulse' },
  { id: 'lunar-surface', name: 'Lunar Surface', category: 'cosmic', theme: 'monochrome', shader: 'noise-flow', interaction: 'tilt-3d', contentStyle: 'classic-overlay', motion: 'slow-drift', postFx: 'film-grain', palette: 'monochrome-light', audio: 'silence' },
  { id: 'ring-system', name: 'Ring System', category: 'cosmic', theme: 'cold-clinical', shader: 'particle-field', interaction: 'gravity-attract', contentStyle: 'floating-3d', motion: 'smooth-flow', postFx: 'subtle-glow', palette: 'arctic-white', audio: 'ambient-light' },

  // === NATURE WORLDS (31-45) ===
  { id: 'neural-forest', name: 'Neural Forest', category: 'nature', theme: 'dark-void', shader: 'neural-network', interaction: 'light-source', contentStyle: 'embedded-world', motion: 'organic-breathe', postFx: 'cinematic-bloom', palette: 'forest-green', audio: 'organic-nature' },
  { id: 'bioluminescent', name: 'Bioluminescent', category: 'nature', theme: 'dark-void', shader: 'neural-network', interaction: 'trail', contentStyle: 'floating-3d', motion: 'gentle-pulse', postFx: 'cinematic-bloom', palette: 'ocean-deep', audio: 'ambient-dark' },
  { id: 'coral-reef', name: 'Coral Reef', category: 'nature', theme: 'chromatic', shader: 'voronoi', interaction: 'ripple', contentStyle: 'wave-text', motion: 'smooth-flow', postFx: 'subtle-glow', palette: 'rainbow-spectrum', audio: 'organic-nature' },
  { id: 'firefly-meadow', name: 'Firefly Meadow', category: 'nature', theme: 'dark-void', shader: 'particle-field', interaction: 'gravity-attract', contentStyle: 'reveal-scroll', motion: 'organic-breathe', postFx: 'cinematic-bloom', palette: 'forest-green', audio: 'organic-nature' },
  { id: 'underwater-deep', name: 'Deep Ocean', category: 'nature', theme: 'dark-void', shader: 'water', interaction: 'ripple', contentStyle: 'liquid-text', motion: 'slow-drift', postFx: 'dreamy-blur', palette: 'ocean-deep', audio: 'ambient-dark' },
  { id: 'aurora-forest', name: 'Aurora Forest', category: 'nature', theme: 'chromatic', shader: 'aurora', interaction: 'parallax-depth', contentStyle: 'embedded-world', motion: 'gentle-pulse', postFx: 'cinematic-bloom', palette: 'forest-green', audio: 'ethereal-pads' },
  { id: 'thunderstorm', name: 'Thunderstorm', category: 'nature', theme: 'harsh-contrast', shader: 'noise-flow', interaction: 'distort', contentStyle: 'glitch-text', motion: 'sharp-snap', postFx: 'harsh-contrast', palette: 'midnight-blue', audio: 'mechanical-industrial' },
  { id: 'cherry-blossom', name: 'Cherry Blossom', category: 'nature', theme: 'dreamy-soft', shader: 'particle-field', interaction: 'parallax-depth', contentStyle: 'reveal-scroll', motion: 'gentle-pulse', postFx: 'dreamy-blur', palette: 'pastel-dream', audio: 'ethereal-pads' },
  { id: 'northern-lights', name: 'Northern Lights', category: 'nature', theme: 'chromatic', shader: 'aurora', interaction: 'trail', contentStyle: 'floating-3d', motion: 'smooth-flow', postFx: 'cinematic-bloom', palette: 'royal-purple', audio: 'ethereal-pads' },
  { id: 'volcanic-night', name: 'Volcanic Night', category: 'nature', theme: 'harsh-contrast', shader: 'fire', interaction: 'gravity-attract', contentStyle: 'embedded-world', motion: 'organic-breathe', postFx: 'cinematic-bloom', palette: 'volcanic-red', audio: 'mechanical-industrial' },
  { id: 'moss-garden', name: 'Moss Garden', category: 'nature', theme: 'warm-organic', shader: 'noise-flow', interaction: 'parallax-depth', contentStyle: 'reveal-scroll', motion: 'slow-drift', postFx: 'subtle-glow', palette: 'forest-green', audio: 'organic-nature' },
  { id: 'ice-cave', name: 'Ice Cave', category: 'nature', theme: 'cold-clinical', shader: 'crystal-cave', interaction: 'light-source', contentStyle: 'morphing-text', motion: 'gentle-pulse', postFx: 'cinematic-bloom', palette: 'arctic-white', audio: 'ambient-light' },
  { id: 'desert-dunes', name: 'Desert Dunes', category: 'nature', theme: 'warm-organic', shader: 'waves', interaction: 'parallax-depth', contentStyle: 'classic-overlay', motion: 'slow-drift', postFx: 'film-grain', palette: 'golden-hour', audio: 'silence' },
  { id: 'rain-forest', name: 'Rain Forest', category: 'nature', theme: 'warm-organic', shader: 'particle-field', interaction: 'ripple', contentStyle: 'embedded-world', motion: 'organic-breathe', postFx: 'subtle-glow', palette: 'forest-green', audio: 'organic-nature' },
  { id: 'crystal-growth', name: 'Crystal Growth', category: 'nature', theme: 'chromatic', shader: 'crystal-cave', interaction: 'light-source', contentStyle: 'floating-3d', motion: 'gentle-pulse', postFx: 'cinematic-bloom', palette: 'rainbow-spectrum', audio: 'ethereal-pads' },

  // === GEOMETRIC WORLDS (46-60) ===
  { id: 'infinite-cubes', name: 'Infinite Cubes', category: 'geometric', theme: 'dark-void', shader: 'grid-distort', interaction: 'gravity-repel', contentStyle: 'floating-3d', motion: 'mechanical-tick', postFx: 'subtle-glow', palette: 'monochrome-dark', audio: 'electronic-pulse' },
  { id: 'wireframe-city', name: 'Wireframe City', category: 'geometric', theme: 'neon-cyber', shader: 'grid-distort', interaction: 'parallax-depth', contentStyle: 'glitch-text', motion: 'smooth-flow', postFx: 'scanlines', palette: 'cyber-pink', audio: 'electronic-pulse' },
  { id: 'tessellation', name: 'Tessellation', category: 'geometric', theme: 'chromatic', shader: 'voronoi', interaction: 'tilt-3d', contentStyle: 'embedded-world', motion: 'mechanical-tick', postFx: 'clean', palette: 'rainbow-spectrum', audio: 'ambient-light' },
  { id: 'sacred-geometry', name: 'Sacred Geometry', category: 'geometric', theme: 'metallic', shader: 'fractal', interaction: 'vortex', contentStyle: 'floating-3d', motion: 'slow-drift', postFx: 'cinematic-bloom', palette: 'golden-hour', audio: 'ethereal-pads' },
  { id: 'isometric-world', name: 'Isometric World', category: 'geometric', theme: 'pastel', shader: 'none', interaction: 'tilt-3d', contentStyle: 'classic-overlay', motion: 'elastic-spring', postFx: 'clean', palette: 'pastel-dream', audio: 'ambient-light' },
  { id: 'fractal-zoom', name: 'Fractal Zoom', category: 'geometric', theme: 'chromatic', shader: 'fractal', interaction: 'gravity-attract', contentStyle: 'morphing-text', motion: 'slow-drift', postFx: 'cinematic-bloom', palette: 'rainbow-spectrum', audio: 'ethereal-pads' },
  { id: 'crystal-lattice', name: 'Crystal Lattice', category: 'geometric', theme: 'cold-clinical', shader: 'crystal-cave', interaction: 'light-source', contentStyle: 'floating-3d', motion: 'gentle-pulse', postFx: 'cinematic-bloom', palette: 'arctic-white', audio: 'ambient-light' },
  { id: 'polygon-storm', name: 'Polygon Storm', category: 'geometric', theme: 'harsh-contrast', shader: 'particle-field', interaction: 'gravity-repel', contentStyle: 'particle-text', motion: 'chaotic-glitch', postFx: 'glitch-heavy', palette: 'monochrome-dark', audio: 'electronic-pulse' },
  { id: 'hex-grid', name: 'Hex Grid', category: 'geometric', theme: 'neon-cyber', shader: 'voronoi', interaction: 'ripple', contentStyle: 'reveal-scroll', motion: 'mechanical-tick', postFx: 'scanlines', palette: 'neon-nights', audio: 'electronic-pulse' },
  { id: 'platonic-solids', name: 'Platonic Solids', category: 'geometric', theme: 'metallic', shader: 'ray-march', interaction: 'tilt-3d', contentStyle: 'floating-3d', motion: 'smooth-flow', postFx: 'subtle-glow', palette: 'monochrome-light', audio: 'ambient-light' },
  { id: 'op-art', name: 'Op Art', category: 'geometric', theme: 'monochrome', shader: 'waves', interaction: 'distort', contentStyle: 'morphing-text', motion: 'gentle-pulse', postFx: 'harsh-contrast', palette: 'monochrome-dark', audio: 'electronic-pulse' },
  { id: 'voxel-world', name: 'Voxel World', category: 'geometric', theme: 'pastel', shader: 'none', interaction: 'parallax-depth', contentStyle: 'classic-overlay', motion: 'elastic-spring', postFx: 'clean', palette: 'pastel-dream', audio: 'ambient-light' },
  { id: 'diamond-facets', name: 'Diamond Facets', category: 'geometric', theme: 'chromatic', shader: 'crystal-cave', interaction: 'light-source', contentStyle: 'floating-3d', motion: 'slow-drift', postFx: 'cinematic-bloom', palette: 'rainbow-spectrum', audio: 'ethereal-pads' },
  { id: 'maze-runner', name: 'Maze Runner', category: 'geometric', theme: 'dark-void', shader: 'grid-distort', interaction: 'parallax-depth', contentStyle: 'reveal-scroll', motion: 'sharp-snap', postFx: 'subtle-glow', palette: 'midnight-blue', audio: 'ambient-dark' },
  { id: 'kaleidoscope', name: 'Kaleidoscope', category: 'geometric', theme: 'chromatic', shader: 'fractal', interaction: 'vortex', contentStyle: 'morphing-text', motion: 'smooth-flow', postFx: 'cinematic-bloom', palette: 'rainbow-spectrum', audio: 'ethereal-pads' },

  // === DIGITAL WORLDS (61-75) ===
  { id: 'matrix-rain', name: 'Matrix Rain', category: 'digital', theme: 'neon-cyber', shader: 'particle-field', interaction: 'ripple', contentStyle: 'glitch-text', motion: 'mechanical-tick', postFx: 'scanlines', palette: 'forest-green', audio: 'electronic-pulse' },
  { id: 'glitch-realm', name: 'Glitch Realm', category: 'digital', theme: 'chromatic', shader: 'noise-flow', interaction: 'distort', contentStyle: 'glitch-text', motion: 'chaotic-glitch', postFx: 'glitch-heavy', palette: 'neon-nights', audio: 'electronic-pulse' },
  { id: 'circuit-board', name: 'Circuit Board', category: 'digital', theme: 'neon-cyber', shader: 'grid-distort', interaction: 'trail', contentStyle: 'typewriter', motion: 'mechanical-tick', postFx: 'scanlines', palette: 'cyber-pink', audio: 'electronic-pulse' },
  { id: 'data-stream', name: 'Data Stream', category: 'digital', theme: 'dark-void', shader: 'particle-field', interaction: 'magnetic', contentStyle: 'particle-text', motion: 'smooth-flow', postFx: 'chromatic-split', palette: 'midnight-blue', audio: 'electronic-pulse' },
  { id: 'hologram', name: 'Hologram', category: 'digital', theme: 'neon-cyber', shader: 'noise-flow', interaction: 'tilt-3d', contentStyle: 'floating-3d', motion: 'gentle-pulse', postFx: 'scanlines', palette: 'cyber-pink', audio: 'electronic-pulse' },
  { id: 'binary-rain', name: 'Binary Rain', category: 'digital', theme: 'dark-void', shader: 'particle-field', interaction: 'parallax-depth', contentStyle: 'typewriter', motion: 'mechanical-tick', postFx: 'scanlines', palette: 'forest-green', audio: 'electronic-pulse' },
  { id: 'pixel-wave', name: 'Pixel Wave', category: 'digital', theme: 'pastel', shader: 'waves', interaction: 'ripple', contentStyle: 'glitch-text', motion: 'elastic-spring', postFx: 'clean', palette: 'pastel-dream', audio: 'electronic-pulse' },
  { id: 'vhs-static', name: 'VHS Static', category: 'digital', theme: 'monochrome', shader: 'noise-flow', interaction: 'distort', contentStyle: 'glitch-text', motion: 'chaotic-glitch', postFx: 'vintage', palette: 'monochrome-dark', audio: 'electronic-pulse' },
  { id: 'synthwave', name: 'Synthwave', category: 'digital', theme: 'neon-cyber', shader: 'grid-distort', interaction: 'parallax-depth', contentStyle: 'reveal-scroll', motion: 'smooth-flow', postFx: 'chromatic-split', palette: 'cyber-pink', audio: 'electronic-pulse' },
  { id: 'cyber-grid', name: 'Cyber Grid', category: 'digital', theme: 'neon-cyber', shader: 'grid-distort', interaction: 'ripple', contentStyle: 'floating-3d', motion: 'mechanical-tick', postFx: 'scanlines', palette: 'neon-nights', audio: 'electronic-pulse' },
  { id: 'neural-net', name: 'Neural Net', category: 'digital', theme: 'dark-void', shader: 'neural-network', interaction: 'magnetic', contentStyle: 'embedded-world', motion: 'organic-breathe', postFx: 'cinematic-bloom', palette: 'royal-purple', audio: 'electronic-pulse' },
  { id: 'ai-dream', name: 'AI Dream', category: 'digital', theme: 'chromatic', shader: 'noise-flow', interaction: 'distort', contentStyle: 'morphing-text', motion: 'smooth-flow', postFx: 'dreamy-blur', palette: 'rainbow-spectrum', audio: 'ethereal-pads' },
  { id: 'crypto-verse', name: 'Crypto Verse', category: 'digital', theme: 'neon-cyber', shader: 'particle-field', interaction: 'gravity-attract', contentStyle: 'particle-text', motion: 'energetic-bounce', postFx: 'chromatic-split', palette: 'neon-nights', audio: 'electronic-pulse' },
  { id: 'retro-terminal', name: 'Retro Terminal', category: 'digital', theme: 'dark-void', shader: 'none', interaction: 'none', contentStyle: 'typewriter', motion: 'mechanical-tick', postFx: 'scanlines', palette: 'forest-green', audio: 'silence' },
  { id: 'quantum-field', name: 'Quantum Field', category: 'digital', theme: 'chromatic', shader: 'particle-field', interaction: 'vortex', contentStyle: 'particle-text', motion: 'chaotic-glitch', postFx: 'chromatic-split', palette: 'rainbow-spectrum', audio: 'electronic-pulse' },

  // === MATERIAL WORLDS (76-85) ===
  { id: 'glass-cathedral', name: 'Glass Cathedral', category: 'material', theme: 'light-ethereal', shader: 'crystal-cave', interaction: 'light-source', contentStyle: 'floating-3d', motion: 'slow-drift', postFx: 'cinematic-bloom', palette: 'arctic-white', audio: 'ethereal-pads' },
  { id: 'marble-palace', name: 'Marble Palace', category: 'material', theme: 'light-ethereal', shader: 'noise-flow', interaction: 'parallax-depth', contentStyle: 'classic-overlay', motion: 'slow-drift', postFx: 'subtle-glow', palette: 'monochrome-light', audio: 'ambient-light' },
  { id: 'copper-patina', name: 'Copper Patina', category: 'material', theme: 'warm-organic', shader: 'noise-flow', interaction: 'tilt-3d', contentStyle: 'embedded-world', motion: 'organic-breathe', postFx: 'film-grain', palette: 'earth-tones', audio: 'ambient-light' },
  { id: 'brushed-steel', name: 'Brushed Steel', category: 'material', theme: 'metallic', shader: 'noise-flow', interaction: 'light-source', contentStyle: 'floating-3d', motion: 'mechanical-tick', postFx: 'subtle-glow', palette: 'monochrome-light', audio: 'mechanical-industrial' },
  { id: 'paper-cut', name: 'Paper Cut', category: 'material', theme: 'paper', shader: 'none', interaction: 'parallax-depth', contentStyle: 'reveal-scroll', motion: 'elastic-spring', postFx: 'clean', palette: 'pastel-dream', audio: 'ambient-light' },
  { id: 'velvet-touch', name: 'Velvet Touch', category: 'material', theme: 'deep-saturated', shader: 'noise-flow', interaction: 'ripple', contentStyle: 'reveal-scroll', motion: 'smooth-flow', postFx: 'subtle-glow', palette: 'royal-purple', audio: 'ethereal-pads' },
  { id: 'concrete-jungle', name: 'Concrete Jungle', category: 'material', theme: 'monochrome', shader: 'noise-flow', interaction: 'parallax-depth', contentStyle: 'classic-overlay', motion: 'slow-drift', postFx: 'film-grain', palette: 'monochrome-light', audio: 'mechanical-industrial' },
  { id: 'ceramic-glaze', name: 'Ceramic Glaze', category: 'material', theme: 'warm-organic', shader: 'liquid-chrome', interaction: 'tilt-3d', contentStyle: 'embedded-world', motion: 'gentle-pulse', postFx: 'subtle-glow', palette: 'earth-tones', audio: 'ambient-light' },
  { id: 'leather-bound', name: 'Leather Bound', category: 'material', theme: 'warm-organic', shader: 'noise-flow', interaction: 'tilt-3d', contentStyle: 'classic-overlay', motion: 'slow-drift', postFx: 'vintage', palette: 'earth-tones', audio: 'silence' },
  { id: 'woven-fabric', name: 'Woven Fabric', category: 'material', theme: 'warm-organic', shader: 'waves', interaction: 'ripple', contentStyle: 'reveal-scroll', motion: 'smooth-flow', postFx: 'subtle-glow', palette: 'earth-tones', audio: 'ambient-light' },

  // === SURREAL WORLDS (86-95) ===
  { id: 'floating-islands', name: 'Floating Islands', category: 'surreal', theme: 'light-ethereal', shader: 'clouds', interaction: 'parallax-depth', contentStyle: 'floating-3d', motion: 'slow-drift', postFx: 'dreamy-blur', palette: 'pastel-dream', audio: 'ethereal-pads' },
  { id: 'mirror-dimension', name: 'Mirror Dimension', category: 'surreal', theme: 'chromatic', shader: 'fractal', interaction: 'distort', contentStyle: 'morphing-text', motion: 'smooth-flow', postFx: 'chromatic-split', palette: 'rainbow-spectrum', audio: 'ethereal-pads' },
  { id: 'dreamscape', name: 'Dreamscape', category: 'surreal', theme: 'dreamy-soft', shader: 'clouds', interaction: 'blob-follow', contentStyle: 'liquid-text', motion: 'gentle-pulse', postFx: 'dreamy-blur', palette: 'pastel-dream', audio: 'ethereal-pads' },
  { id: 'infinite-stairs', name: 'Infinite Stairs', category: 'surreal', theme: 'monochrome', shader: 'ray-march', interaction: 'parallax-depth', contentStyle: 'reveal-scroll', motion: 'slow-drift', postFx: 'subtle-glow', palette: 'monochrome-dark', audio: 'ambient-dark' },
  { id: 'melting-reality', name: 'Melting Reality', category: 'surreal', theme: 'chromatic', shader: 'liquid-chrome', interaction: 'distort', contentStyle: 'liquid-text', motion: 'smooth-flow', postFx: 'chromatic-split', palette: 'rainbow-spectrum', audio: 'ethereal-pads' },
  { id: 'time-warp', name: 'Time Warp', category: 'surreal', theme: 'dark-void', shader: 'gravity-well', interaction: 'vortex', contentStyle: 'morphing-text', motion: 'chaotic-glitch', postFx: 'glitch-heavy', palette: 'midnight-blue', audio: 'electronic-pulse' },
  { id: 'upside-down', name: 'Upside Down', category: 'surreal', theme: 'dark-void', shader: 'particle-field', interaction: 'gravity-attract', contentStyle: 'floating-3d', motion: 'slow-drift', postFx: 'film-grain', palette: 'monochrome-dark', audio: 'ambient-dark' },
  { id: 'paper-world', name: 'Paper World', category: 'surreal', theme: 'paper', shader: 'none', interaction: 'parallax-depth', contentStyle: 'split-chars', motion: 'elastic-spring', postFx: 'clean', palette: 'pastel-dream', audio: 'ambient-light' },
  { id: 'origami-universe', name: 'Origami Universe', category: 'surreal', theme: 'paper', shader: 'none', interaction: 'tilt-3d', contentStyle: 'reveal-scroll', motion: 'sharp-snap', postFx: 'clean', palette: 'pastel-dream', audio: 'ambient-light' },
  { id: 'impossible-space', name: 'Impossible Space', category: 'surreal', theme: 'chromatic', shader: 'ray-march', interaction: 'distort', contentStyle: 'morphing-text', motion: 'slow-drift', postFx: 'chromatic-split', palette: 'rainbow-spectrum', audio: 'ethereal-pads' },

  // === MINIMAL/MAXIMAL (96-100) ===
  { id: 'pure-white', name: 'Pure White', category: 'minimal', theme: 'light-ethereal', shader: 'none', interaction: 'elastic', contentStyle: 'classic-overlay', motion: 'gentle-pulse', postFx: 'clean', palette: 'monochrome-light', audio: 'silence' },
  { id: 'pure-black', name: 'Pure Black', category: 'minimal', theme: 'dark-void', shader: 'none', interaction: 'light-source', contentStyle: 'reveal-scroll', motion: 'slow-drift', postFx: 'subtle-glow', palette: 'monochrome-dark', audio: 'ambient-dark' },
  { id: 'sensory-overload', name: 'Sensory Overload', category: 'maximal', theme: 'chromatic', shader: 'fractal', interaction: 'vortex', contentStyle: 'glitch-text', motion: 'chaotic-glitch', postFx: 'glitch-heavy', palette: 'rainbow-spectrum', audio: 'electronic-pulse' },
  { id: 'everything-everywhere', name: 'Everything Everywhere', category: 'maximal', theme: 'chromatic', shader: 'particle-field', interaction: 'gravity-repel', contentStyle: 'particle-text', motion: 'energetic-bounce', postFx: 'chromatic-split', palette: 'neon-nights', audio: 'electronic-pulse' },
  { id: 'zen-garden', name: 'Zen Garden', category: 'minimal', theme: 'light-ethereal', shader: 'waves', interaction: 'ripple', contentStyle: 'reveal-scroll', motion: 'slow-drift', postFx: 'subtle-glow', palette: 'earth-tones', audio: 'organic-nature' },
];

export function getBlueprintById(id: string): WorldBlueprint | undefined {
  return WORLD_BLUEPRINTS.find(b => b.id === id);
}

export function getBlueprintsByCategory(category: BlueprintCategory): WorldBlueprint[] {
  return WORLD_BLUEPRINTS.filter(b => b.category === category);
}

export function getBlueprintsByShader(shader: ShaderType): WorldBlueprint[] {
  return WORLD_BLUEPRINTS.filter(b => b.shader === shader);
}

export function getBlueprintsByTheme(theme: VisualTheme): WorldBlueprint[] {
  return WORLD_BLUEPRINTS.filter(b => b.theme === theme);
}

export function getCompatibleBlueprints(partial: Partial<WorldBlueprint>): WorldBlueprint[] {
  return WORLD_BLUEPRINTS.filter(b => {
    if (partial.category && b.category !== partial.category) return false;
    if (partial.theme && b.theme !== partial.theme) return false;
    if (partial.shader && b.shader !== partial.shader) return false;
    if (partial.interaction && b.interaction !== partial.interaction) return false;
    return true;
  });
}

export function getAllCategories(): BlueprintCategory[] {
  return ['fluid', 'cosmic', 'nature', 'geometric', 'digital', 'material', 'surreal', 'minimal', 'maximal', 'retro'];
}

export function getAllThemes(): VisualTheme[] {
  return ['dark-void', 'light-ethereal', 'neon-cyber', 'warm-organic', 'cold-clinical', 'dreamy-soft', 'harsh-contrast', 'monochrome', 'chromatic', 'pastel', 'deep-saturated', 'metallic', 'glass', 'paper', 'liquid'];
}

export function getAllShaders(): ShaderType[] {
  return ['liquid-chrome', 'aurora', 'gravity-well', 'particle-field', 'neural-network', 'crystal-cave', 'noise-flow', 'voronoi', 'ray-march', 'fractal', 'waves', 'smoke', 'fire', 'water', 'clouds', 'stars', 'grid-distort', 'blob', 'gradient-mesh', 'none'];
}
