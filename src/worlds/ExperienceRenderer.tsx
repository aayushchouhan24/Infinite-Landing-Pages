/**
 * Experience Renderer — The main 3D scene orchestrator
 *
 * Takes WorldDNA and renders the complete interactive experience.
 * This is NOT a landing page — it's a world.
 */

import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  OrbitControls,
  PerspectiveCamera,
  Html,
  useProgress,
} from '@react-three/drei';
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
  Noise,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

import type { WorldDNA } from '../core/world/dna';
import { LiquidChrome } from '../effects/LiquidChrome';
import { Aurora } from '../effects/Aurora';
import { GravityWell } from '../effects/GravityWell';
import { ParticleField } from '../effects/ParticleField';
import { NeuralNetwork } from '../effects/NeuralNetwork';
import { CrystalCave } from '../effects/CrystalCave';
import { NoiseFlow } from '../effects/NoiseFlow';
import { GridDistort } from '../effects/GridDistort';
import { WavePattern } from '../effects/WavePattern';

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div style={{
        color: 'white',
        fontSize: '14px',
        fontFamily: 'system-ui',
        textAlign: 'center',
      }}>
        <div style={{ marginBottom: '8px' }}>Entering World...</div>
        <div style={{
          width: '200px',
          height: '2px',
          background: 'rgba(255,255,255,0.2)',
          borderRadius: '1px',
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: 'white',
            borderRadius: '1px',
            transition: 'width 0.3s',
          }} />
        </div>
      </div>
    </Html>
  );
}

interface WorldBackgroundProps {
  dna: WorldDNA;
}

function WorldBackground({ dna }: WorldBackgroundProps) {
  const archetypeId = dna.archetype.id;
  const palette = dna.palette;

  switch (archetypeId) {
    case 'liquid-chrome':
    case 'mercury-ocean':
      return (
        <LiquidChrome
          color1={palette.background}
          color2={palette.primary}
          color3={palette.accent}
          speed={dna.timing.animationSpeed * 0.3}
          distortion={1.0}
          reflectivity={1.0}
          mouseInfluence={2.0}
        />
      );

    case 'gravity-well':
    case 'black-hole':
      return (
        <GravityWell
          color1={palette.primary}
          color2={palette.secondary}
          accretionColor={palette.accent}
          distortion={1.5}
          eventHorizon={0.15}
          accretionSpeed={dna.timing.animationSpeed * 0.3}
        />
      );

    case 'aurora-realm':
    case 'nebula-dream':
      return (
        <Aurora
          color1={palette.primary}
          color2={palette.secondary}
          color3={palette.accent}
          speed={dna.timing.animationSpeed * 0.5}
          intensity={1.5}
          waveCount={5}
        />
      );

    case 'neural-forest':
    case 'fractal-growth':
      return (
        <NeuralNetwork
          nodeCount={200}
          connectionDistance={6}
          color={palette.accent}
          spread={25}
          mouseInfluence={10}
          glow={1.5}
        />
      );

    case 'crystal-cave':
      return (
        <CrystalCave
          color1={palette.background}
          color2={palette.primary}
          crystalDensity={5}
          glowIntensity={2.5}
        />
      );

    case 'matrix-rain':
    case 'glitch-dimension':
      return (
        <>
          <mesh position={[0, 0, -20]}>
            <planeGeometry args={[100, 100]} />
            <meshBasicMaterial color={new THREE.Color(0, 0, 0)} />
          </mesh>
          <ParticleField
            count={5000}
            size={2}
            color={[0.2, 1.0, 0.3]}
            speed={2}
            mouseInfluence={3}
            glow={1}
            spread={40}
          />
        </>
      );

    case 'infinite-cubes':
    case 'volumetric-fog':
    case 'silk-flow':
      return (
        <NoiseFlow
          color1={palette.background}
          color2={palette.primary}
          color3={palette.accent}
          speed={dna.timing.animationSpeed * 0.3}
          scale={4}
          complexity={6}
        />
      );

    case 'glass-architecture':
    case 'floating-islands':
      return (
        <WavePattern
          color1={palette.background}
          color2={palette.primary}
          color3={palette.accent}
          waveCount={4}
          waveSpeed={dna.timing.animationSpeed}
          waveAmplitude={0.15}
        />
      );

    case 'mirror-dimension':
      return (
        <GridDistort
          gridColor={[palette.primary[0], palette.primary[1], palette.primary[2]]}
          glowColor={[palette.accent[0], palette.accent[1], palette.accent[2]]}
          backgroundColor={[palette.background[0], palette.background[1], palette.background[2]]}
          gridSize={12}
          distortAmount={0.8}
          perspective={2.5}
          glowIntensity={2}
        />
      );

    default:
      return (
        <mesh position={[0, 0, -20]}>
          <planeGeometry args={[100, 100]} />
          <meshBasicMaterial
            color={new THREE.Color(...palette.background)}
          />
        </mesh>
      );
  }
}

interface WorldParticlesProps {
  dna: WorldDNA;
}

function WorldParticles({ dna }: WorldParticlesProps) {
  const particles = dna.environment.particles;
  if (!particles) return null;

  return (
    <ParticleField
      count={particles.count}
      size={particles.maxSize * 100}
      color={particles.color}
      speed={particles.speed}
      mouseInfluence={particles.reactivity * 10}
      glow={0.5}
      spread={particles.spread}
    />
  );
}

interface WorldFogProps {
  dna: WorldDNA;
}

function WorldFog({ dna }: WorldFogProps) {
  const { scene } = useThree();

  useEffect(() => {
    const env = dna.environment;
    if (env.fogDensity > 0) {
      scene.fog = new THREE.FogExp2(
        new THREE.Color(...env.fogColor).getHex(),
        env.fogDensity
      );
    } else {
      scene.fog = null;
    }

    return () => {
      scene.fog = null;
    };
  }, [dna, scene]);

  return null;
}

interface CameraDriftProps {
  dna: WorldDNA;
}

function CameraDrift({ dna }: CameraDriftProps) {
  const { camera } = useThree();
  const initialPosition = useRef(new THREE.Vector3(...dna.camera.position));

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const cam = dna.camera;

    const driftX = Math.sin(time * cam.driftSpeed) * cam.driftAmplitude[0];
    const driftY = Math.cos(time * cam.driftSpeed * 0.7) * cam.driftAmplitude[1];
    const driftZ = Math.sin(time * cam.driftSpeed * 0.5) * cam.driftAmplitude[2];

    camera.position.x = initialPosition.current.x + driftX;
    camera.position.y = initialPosition.current.y + driftY;
    camera.position.z = initialPosition.current.z + driftZ;
  });

  return null;
}

interface WorldLightingProps {
  dna: WorldDNA;
}

function WorldLighting({ dna }: WorldLightingProps) {
  const env = dna.environment;
  const palette = dna.palette;

  return (
    <>
      <ambientLight
        color={new THREE.Color(...env.ambientColor)}
        intensity={env.ambientIntensity}
      />
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.5}
        color={new THREE.Color(...palette.primary)}
      />
      <pointLight
        position={[-10, -10, -5]}
        intensity={0.3}
        color={new THREE.Color(...palette.accent)}
      />
    </>
  );
}

interface PostProcessingEffectsProps {
  dna: WorldDNA;
}

function PostProcessingEffects({ dna }: PostProcessingEffectsProps) {
  const pp = dna.postProcessing;

  return (
    <EffectComposer>
      <Bloom
        intensity={pp.bloomIntensity}
        luminanceThreshold={pp.bloomThreshold}
        luminanceSmoothing={0.9}
        radius={pp.bloomRadius}
      />
      <ChromaticAberration
        offset={new THREE.Vector2(pp.chromaticAberration, pp.chromaticAberration)}
        blendFunction={BlendFunction.NORMAL}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette
        darkness={pp.vignetteIntensity}
        offset={0.3}
      />
      <Noise
        opacity={pp.noiseIntensity}
        blendFunction={BlendFunction.OVERLAY}
      />
    </EffectComposer>
  );
}

interface ContentLayerProps {
  dna: WorldDNA;
  content?: {
    title?: string;
    subtitle?: string;
    cta?: string;
  } | undefined;
}

function ContentLayer({ dna, content }: ContentLayerProps) {
  const { title = 'Experience', subtitle = 'A new dimension', cta = 'Enter' } = content || {};

  return (
    <Html
      fullscreen
      style={{
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: `rgb(${dna.palette.text.map(c => Math.round(c * 255)).join(',')})`,
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <h1
          style={{
            fontSize: `clamp(3rem, ${dna.content.headingScale * 2}vw, 8rem)`,
            fontWeight: dna.content.fontWeight,
            letterSpacing: `${dna.content.letterSpacing}em`,
            lineHeight: dna.content.lineHeight,
            margin: 0,
            textShadow: dna.content.textShadow
              ? `0 0 40px rgba(${dna.palette.glow.map(c => Math.round(c * 255)).join(',')}, 0.5)`
              : 'none',
            animation: 'fadeInUp 1.5s ease-out',
          }}
        >
          {title}
        </h1>

        <p
          style={{
            fontSize: `clamp(1rem, ${dna.content.bodyScale}vw, 1.5rem)`,
            color: `rgb(${dna.palette.textSecondary.map(c => Math.round(c * 255)).join(',')})`,
            maxWidth: '600px',
            margin: '1.5rem 0 2.5rem',
            animation: 'fadeInUp 1.5s ease-out 0.2s both',
          }}
        >
          {subtitle}
        </p>

        <button
          style={{
            pointerEvents: 'auto',
            padding: '1rem 3rem',
            fontSize: '1.1rem',
            fontWeight: 600,
            background: `rgba(${dna.palette.primary.map(c => Math.round(c * 255)).join(',')}, 0.8)`,
            color: `rgb(${dna.palette.text.map(c => Math.round(c * 255)).join(',')})`,
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s ease',
            animation: 'fadeInUp 1.5s ease-out 0.4s both',
            boxShadow: dna.content.textGlow
              ? `0 0 30px rgba(${dna.palette.glow.map(c => Math.round(c * 255)).join(',')}, 0.4)`
              : 'none',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = `0 0 50px rgba(${dna.palette.glow.map(c => Math.round(c * 255)).join(',')}, 0.6)`;
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = dna.content.textGlow
              ? `0 0 30px rgba(${dna.palette.glow.map(c => Math.round(c * 255)).join(',')}, 0.4)`
              : 'none';
          }}
        >
          {cta}
        </button>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </Html>
  );
}

interface ExperienceSceneProps {
  dna: WorldDNA;
  content?: {
    title?: string;
    subtitle?: string;
    cta?: string;
  } | undefined;
}

function ExperienceScene({ dna, content }: ExperienceSceneProps) {
  const cameraType = dna.archetype.camera.type;

  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={dna.camera.position}
        fov={dna.camera.fov}
        near={dna.camera.near}
        far={dna.camera.far}
      />

      {cameraType === 'orbit' && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      )}

      <CameraDrift dna={dna} />
      <WorldFog dna={dna} />
      <WorldLighting dna={dna} />

      <WorldBackground dna={dna} />
      <WorldParticles dna={dna} />

      <ContentLayer dna={dna} content={content} />

      <PostProcessingEffects dna={dna} />
    </>
  );
}

interface ExperienceRendererProps {
  dna: WorldDNA;
  content?: {
    title?: string;
    subtitle?: string;
    cta?: string;
  };
  className?: string;
  style?: React.CSSProperties;
}

export function ExperienceRenderer({
  dna,
  content,
  className,
  style,
}: ExperienceRendererProps) {
  return (
    <div
      className={className}
      style={{
        width: '100vw',
        height: '100vh',
        background: `rgb(${dna.palette.background.map(c => Math.round(c * 255)).join(',')})`,
        ...style,
      }}
    >
      <Canvas
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1,
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={<Loader />}>
          <ExperienceScene dna={dna} content={content} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default ExperienceRenderer;
