# Experience Engine Architecture

## Core Philosophy

This is NOT a landing page generator.
This is NOT a template system.
This is NOT "randomized styling on the same structure."

This is an **experience generation engine**.

Every generated website should feel like it was handcrafted by a completely different creative agency. No two outputs should ever feel related.

---

## The Problem with the Previous Approach

The previous implementation generated:
- Same structure (Hero → Features → Stats → CTA → Footer)
- Same rendering approach (React components with inline styles)
- Same interaction model (hover effects, scroll reveal)
- Same content flow (top to bottom, section by section)
- Different colors, fonts, spacing

This is fundamentally wrong. Changing styling does not create unique experiences.

---

## The New Approach

Instead of combining **sections**, combine **systems**.

Instead of **layout variations**, create **experience archetypes**.

Instead of **styling randomization**, generate **design languages**.

---

## Experience Archetypes

Each archetype represents a fundamentally different type of digital experience:

### 1. CINEMATIC
- Camera travels through 3D space
- Content exists IN the world
- Scroll drives camera movement
- Lighting tells the story
- Feels like: Interactive film, Apple keynote

### 2. ENVIRONMENT
- You're inside a 3D space
- Navigate by exploring
- Objects ARE the content
- WebGL is primary rendering
- Feels like: Game, virtual tour, museum

### 3. INSTALLATION
- One powerful interactive piece
- The interaction IS the experience
- Minimal or no traditional "content"
- Art-first approach
- Feels like: Digital art, exhibit, demo

### 4. EDITORIAL
- Typography-driven
- Experimental layouts
- Breaking grid conventions
- Reading IS the experience
- Feels like: Magazine, brutalist design, art direction

### 5. INTERFACE
- Feels like software, not a website
- Panels, windows, interactions
- Dense information architecture
- Functional aesthetic
- Feels like: OS, dashboard, tool

### 6. NARRATIVE
- Story unfolds through interaction
- Sequential revelation
- Each action advances the story
- Emotional arc
- Feels like: Interactive story, documentary

### 7. PLAYGROUND
- Physics, particles, simulations
- User creates/affects the experience
- Experimental, generative
- No fixed path
- Feels like: Experiment, toy, sandbox

### 8. PORTAL
- Distinct spaces connected by transitions
- Each "room" is different
- Transitions ARE the experience
- Spatial navigation
- Feels like: Exhibition, multiverse

### 9. INFINITE
- No end, procedurally generated
- Content emerges as you go
- Endless exploration
- Generative systems
- Feels like: Infinite scroll evolved, generative art

### 10. PERFORMANCE
- Time-based, choreographed
- Animations drive the experience
- Passive viewing with interaction points
- Cinematic pacing
- Feels like: Music video, demo reel, showreel

---

## System Combinations

Instead of assembling sections, combine these systems:

### Rendering Systems
- **WebGL-Primary**: Three.js scene is the entire experience
- **DOM-Primary**: Traditional DOM with WebGL accents
- **Layered**: DOM content floating over WebGL background
- **Hybrid**: Seamless mix of DOM and WebGL elements
- **Canvas-2D**: Custom 2D canvas rendering
- **SVG-Driven**: Animated SVG as primary visual

### Camera Systems
- **Static**: Fixed camera, content moves
- **Orbit**: User-controlled rotation
- **Dolly**: Scroll drives forward/back movement
- **Rail**: Camera follows predefined path
- **Free**: User navigates freely
- **Cinematic**: Keyframed camera moves on triggers
- **Parallax**: Layers move at different rates
- **First-Person**: Inside the scene looking out

### Interaction Paradigms
- **Scroll-Driven**: Scroll controls everything
- **Drag-Explore**: Click and drag to navigate
- **Click-Reveal**: Click to reveal content
- **Hover-React**: Environment responds to cursor
- **Physics-Play**: Objects have physical properties
- **Gesture-Based**: Swipe, pinch, rotate
- **Time-Based**: Experience unfolds over time
- **Sound-Reactive**: Audio drives visuals
- **Proximity**: Cursor proximity affects elements

### Content Revelation
- **All-Visible**: Everything visible, scroll to navigate
- **Progressive**: Content appears as you progress
- **Triggered**: Actions reveal content
- **Ambient**: Content is part of environment
- **Interactive**: Must interact to see content
- **Generative**: Content generated on the fly
- **Layered**: Content at different depths

### Transition Systems
- **Cut**: Instant switches
- **Morph**: Elements transform into each other
- **Portal**: Move through openings to new spaces
- **Fade**: Opacity transitions
- **Spatial**: Move through 3D space to transition
- **Zoom**: Scale in/out to transition
- **Glitch**: Distortion-based transitions
- **Reveal**: Mask/unmask reveals

### Visual Systems
- **Shader-Background**: Full-screen shader as base
- **Particle-Field**: Particle systems create atmosphere
- **Volumetric**: Fog, god rays, atmosphere
- **Reflection**: Mirrors, glass, water
- **Refraction**: Light bending through materials
- **Emission**: Glowing, neon, light sources
- **Shadows**: Shadow-play, silhouettes
- **Post-Processing**: Bloom, DOF, chromatic aberration

### Material Languages
- **Liquid Metal**: Chrome, mercury, reflective fluids
- **Glass**: Transparency, refraction, frosted
- **Organic**: Soft, flowing, biological
- **Paper/Fabric**: Tactile, folded, layered
- **Crystal**: Faceted, refractive, hard edges
- **Digital**: Glitch, scan lines, pixels
- **Smoke/Vapor**: Volumetric, flowing, ephemeral
- **Stone/Concrete**: Brutalist, heavy, textured

### Motion Languages
- **Mechanical**: Precise, stepped, robotic
- **Organic**: Flowing, natural, eased
- **Elastic**: Bouncy, springy, overshooting
- **Liquid**: Fluid, morphing, continuous
- **Glitch**: Stuttering, jumping, broken
- **Cinematic**: Slow, dramatic, weighted
- **Hyper**: Fast, snappy, energetic
- **Ambient**: Subtle, breathing, floating

### Typography Systems
- **Monumental**: Huge, architectural, statement
- **Editorial**: Classic, refined, readable
- **Experimental**: Broken, animated, unconventional
- **Technical**: Monospace, data, precise
- **Handmade**: Organic, imperfect, human
- **Minimal**: Barely there, whispered
- **Kinetic**: Text that moves, transforms

---

## Generation Pipeline

```
Seed
↓
Experience Archetype Selection
↓
System Combination
  - Rendering approach
  - Camera system
  - Interaction paradigm
  - Content revelation
  - Transition system
  - Visual systems
  - Material language
  - Motion language
  - Typography system
↓
Brand Generation
  - Real company
  - Real products
  - Real story
  - Real imagery strategy
↓
Scene Composition
  - 3D environment
  - Object placement
  - Lighting design
  - Material assignment
↓
Content Integration
  - Where content lives
  - How it's revealed
  - What form it takes
↓
Interaction Mapping
  - What triggers what
  - How user navigates
  - What responds to input
↓
Animation Choreography
  - Entrance sequences
  - Idle states
  - Transition timings
  - Micro-interactions
↓
Rendering
```

---

## Key Principles

### 1. No Default Structure
There is no "hero section." There is no "features grid." There is no "footer."
The structure emerges from the experience archetype and system combination.

### 2. Rendering-First Thinking
Don't start with DOM and add WebGL. Start with "what is the visual experience?" and choose rendering accordingly.

### 3. Interaction is Core
Every experience must have a unique interaction language. Not "hover to scale" — but a complete philosophy of how the user relates to the experience.

### 4. Content is Integrated
Content doesn't sit "on top of" the experience. Content IS part of the experience. Text can be 3D. Images can be materials. The brand exists within the world.

### 5. Motion is Identity
Animation isn't decoration. The motion language defines the personality. Every animation should feel like it belongs to this specific experience.

### 6. Real Brands Only
No "Company Name" or "Lorem ipsum." Generate believable companies with real-sounding products, genuine-feeling copy, and coherent brand stories.

---

## Implementation Approach

### Phase 1: Core Systems
Build independent systems that can combine:
- WebGL renderer with multiple scene types
- Camera controller with multiple modes
- Interaction manager with multiple paradigms
- Transition system with multiple effects
- Shader library with multiple effects

### Phase 2: Experience Templates
Create base implementations for each archetype:
- Cinematic experience skeleton
- Environment experience skeleton
- Installation experience skeleton
- etc.

### Phase 3: Combination Logic
Build the intelligence that combines systems appropriately:
- Which systems work together
- How to transition between paradigms
- How to integrate content into each approach

### Phase 4: Brand Generation
Sophisticated brand creation:
- Industry-appropriate naming
- Realistic product lines
- Genuine-sounding copy
- Coherent visual identity
- Believable imagery descriptions

### Phase 5: Polish Systems
The details that make experiences feel handcrafted:
- Micro-interactions
- Loading experiences
- Sound design
- Performance optimization
- Accessibility considerations

---

## Success Criteria

Show someone 100 generated experiences.

They should:
- Never realize they came from the same engine
- Think each was made by a different agency
- Want to explore each one
- Remember specific experiences
- Be surprised by the variety

If the output feels like "templates with different colors," we have failed.
