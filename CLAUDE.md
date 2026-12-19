# InfiniteLandingPages — Experience Engine

Not a landing page generator. A **world generator**.

Every page is an interactive digital installation. Visitors don't read a website — they enter a world.

## Quick Start

```bash
npm install
npm run dev          # Frontend: http://localhost:3000
npm run dev:server   # Backend API: http://localhost:3001
npm run dev:all      # Both simultaneously
```

## Core Philosophy

**This is NOT a website generator.** Every output must:
- Have a unique 3D environment (shaders, particles, atmospherics)
- Feature at least one signature interaction
- Make someone stop scrolling within 2 seconds
- Feel like entering a game, not reading a webpage

## Architecture

```
src/
├── core/
│   ├── world/        # World archetypes & DNA generation
│   │   ├── archetypes.ts  # 18+ world types (Liquid Chrome, Gravity Well, etc.)
│   │   └── dna.ts         # WorldDNA generator (replaces DesignDNA)
│   ├── random/       # PRNG: SplitMix64, PCG32, xoroshiro128+
│   ├── math/         # Vectors, matrices, easing, interpolation
│   ├── noise/        # Perlin, Simplex, fBm, Voronoi, Curl
│   └── color/        # OKLCH-based palette generation
├── effects/          # GPU shaders & visual effects
│   ├── LiquidChrome.tsx   # Raymarched chrome metaballs
│   ├── Aurora.tsx         # Northern lights shader
│   ├── GravityWell.tsx    # Spacetime distortion
│   ├── ParticleField.tsx  # GPU particles
│   ├── NeuralNetwork.tsx  # Bioluminescent connections
│   └── CrystalCave.tsx    # Refractive crystals
├── worlds/           # Experience renderers
│   └── ExperienceRenderer.tsx  # Main 3D scene orchestrator
├── api/              # Backend client
└── App.tsx           # Main application

server/
└── index.ts          # Express API (MongoDB, S3, Bedrock)
```

## World Archetypes

Each world has a complete visual universe:

| Category | Worlds |
|----------|--------|
| Liquid | Liquid Chrome, Mercury Ocean |
| Cosmic | Gravity Well, Nebula Dream, Event Horizon |
| Organic | Neural Forest, Fractal Growth |
| Geometric | Crystal Cave, Infinite Cubes |
| Atmospheric | Aurora Realm, Volumetric Dreams |
| Digital | Matrix Rain, Glitch Dimension |
| Material | Glass Architecture, Silk Flow |
| Surreal | Floating Islands, Mirror Dimension |

## Absolute Rules

**NEVER:**
- Use `Math.random()` — all randomness through PRNG
- Generate SaaS-style templates (hero/cards/footer)
- Create "modern minimal" designs
- Output anything that resembles Tailwind/Bootstrap
- Place content ON TOP of background — integrate it INTO the world

**ALWAYS:**
- Derive everything from WorldDNA
- Include GPU shaders for backgrounds
- Add cursor interactions
- Make scroll transform the world
- Ensure same seed = same world

## WorldDNA (replaces DesignDNA)

```typescript
interface WorldDNA {
  seed: string;
  archetype: WorldArchetype;  // Full world definition
  environment: GeneratedEnvironment;  // Fog, sky, particles
  camera: GeneratedCamera;  // Position, drift, DOF
  interaction: GeneratedInteraction;  // Cursor, hover, click, scroll
  postProcessing: GeneratedPostProcessing;  // Bloom, CA, vignette
  content: GeneratedContent;  // Typography style, placement
  palette: WorldPalette;  // Colors derived for this world
  timing: WorldTiming;  // Animation speeds
}
```

## Backend API

Environment variables (`.env`):
```
MONGODB_URI=
APP_AWS_REGION=
APP_AWS_ACCESS_KEY_ID=
APP_AWS_SECRET_ACCESS_KEY=
APP_AWS_S3_BUCKET=
BEDROCK_MODEL_ID=
```

Endpoints:
- `GET /api/worlds` — List saved worlds
- `GET /api/worlds/:seed` — Get specific world
- `POST /api/worlds` — Save world
- `POST /api/ai/enhance-world` — AI-enhanced content
- `POST /api/ai/generate-content` — AI copywriting
- `GET /api/upload-url` — S3 presigned upload
- `GET /api/featured-worlds` — Curated worlds

## Testing

Add `?seed=anything` to URL for deterministic testing.
Add `?world=liquid-chrome` to force a specific archetype.

## Development Phases

1. ✅ Architecture & Math
2. ✅ Random Engine (PRNGs)
3. ✅ Noise Engine
4. ✅ Color Engine
5. ✅ World Archetypes (18 types)
6. ✅ WorldDNA Generator
7. ✅ GPU Shader Effects (6 effects)
8. ✅ Experience Renderer
9. ✅ Backend API (MongoDB, S3, Bedrock)
10. 🔲 More world effects
11. 🔲 Scroll-driven transformations
12. 🔲 3D typography integration
13. 🔲 Sound design
