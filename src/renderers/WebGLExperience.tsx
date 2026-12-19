/**
 * WebGL Experience Renderer
 *
 * Renders WebGL-primary and layered experiences.
 * The 3D scene IS the experience.
 */

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  MeshTransmissionMaterial,
} from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Vignette, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

import type { ExperienceBlueprint, ObjectConfig, SceneConfig, PostProcessingConfig } from '../engine/experiences/types';
import { createRng } from '../engine/experiences/generate';
import { COLOR_PALETTES } from '../engine/experiences/scene';

interface Props {
  blueprint: ExperienceBlueprint;
  /** where the hero text sits, so the world can make room for it */
  heroLayout?: 'center' | 'left' | 'giant' | undefined;
}

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Drives the whole world from page scroll and the cursor: it turns, sinks and
 * drifts as you read down the page, and leans toward the pointer.
 */
function ScrollRig({ heroLayout = 'center', fit = 1, children }: { heroLayout?: Props['heroLayout']; fit?: number; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const { size, viewport, camera } = useThree();
  const wide = size.width > 960;
  // world-space width of the screen at the origin, so offsets track the viewport
  const vw = viewport.getCurrentViewport(camera, [0, 0, 0]).width;
  const vh = viewport.getCurrentViewport(camera, [0, 0, 0]).height;
  const baseX = !wide ? 0 : heroLayout === 'left' ? vw * 0.24 : heroLayout === 'giant' ? vw * 0.3 : 0;
  // on narrow screens the copy fills the lower half, so lift the world above it
  const baseY = heroLayout === 'giant' || !wide ? vh * 0.3 : 0;
  // sections marked data-world="right" want the world beside their (left-aligned) text
  const stages = useMemo(() => [...document.querySelectorAll<HTMLElement>('[data-world]')], []);
  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = window.scrollY / max; // 0..1 down the page
    const hero = Math.min(1, window.scrollY / window.innerHeight); // 0..1 through the hero
    const k = 1 - Math.exp(-dt * 3); // frame-rate independent ease
    let stage = 0;
    for (const el of stages) {
      const r = el.getBoundingClientRect();
      stage = Math.max(stage, 1 - Math.min(1, Math.abs(r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight));
    }
    const drift = baseX * (1 - hero) + Math.sin(p * Math.PI * 2) * vw * (wide ? 0.12 : 0.05);
    const x = drift * (1 - stage) + stage * vw * (wide ? 0.27 : 0) + state.pointer.x * 0.35;
    const y = baseY * (1 - hero) - hero * 0.6 + Math.sin(p * Math.PI * 3) * 0.4 + state.pointer.y * 0.25;
    g.position.x += (x - g.position.x) * k;
    g.position.y += (y - g.position.y) * k;
    g.rotation.y += (p * Math.PI * 1.6 + state.pointer.x * 0.25 - g.rotation.y) * k;
    g.rotation.x += (p * 0.6 - state.pointer.y * 0.15 - g.rotation.x) * k;
    const s = fit * (1 - 0.18 * Math.sin(p * Math.PI));
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * k);
  });
  return <group ref={ref}>{children}</group>;
}

function PostEffects({ config }: { config: PostProcessingConfig }) {
  const bloom = config.bloom;
  const ca = config.chromaticAberration;
  const vig = config.vignette;
  const noise = config.noise;

  return (
    <EffectComposer>
      <Bloom
        intensity={bloom?.intensity ?? 0}
        luminanceThreshold={bloom?.threshold ?? 1}
        luminanceSmoothing={0.9}
        radius={bloom?.radius ?? 0}
      />
      <ChromaticAberration
        offset={new THREE.Vector2(ca?.offset ?? 0, ca?.offset ?? 0)}
        blendFunction={BlendFunction.NORMAL}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette darkness={vig?.darkness ?? 0} offset={vig?.offset ?? 1} />
      <Noise opacity={noise?.intensity ?? 0} blendFunction={BlendFunction.OVERLAY} />
    </EffectComposer>
  );
}

function SceneObject({ config, still }: { config: ObjectConfig; still: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  // distortion needs a dense mesh, otherwise it reads as crumpled low-poly
  const smooth = config.material.type === 'shader' || config.animation?.type === 'morph';
  const geometry = useMemo(() => {
    switch (config.geometry) {
      case 'sphere': return new THREE.SphereGeometry(1, 64, 64);
      case 'box': return new THREE.BoxGeometry(1, 1, 1);
      case 'torus': return new THREE.TorusGeometry(1, 0.4, 32, 100);
      case 'torusKnot': return new THREE.TorusKnotGeometry(1, 0.3, 128, 32);
      case 'icosahedron': return new THREE.IcosahedronGeometry(1, smooth ? 16 : 1);
      case 'cylinder': return new THREE.CylinderGeometry(0.5, 0.5, 1, 32);
      case 'cone': return new THREE.ConeGeometry(0.5, 1, 32);
      default: return new THREE.SphereGeometry(1, 32, 32);
    }
  }, [config.geometry, smooth]);

  useFrame((state) => {
    if (!meshRef.current || !config.animation || still) return;

    const t = state.clock.elapsedTime;
    const { type, params } = config.animation;

    if (type === 'rotate') {
      const speed = params.speed || 0.5;
      const axis = params.axis || 1;
      if (axis === 0) meshRef.current.rotation.x += speed * 0.01;
      if (axis === 1) meshRef.current.rotation.y += speed * 0.01;
      if (axis === 2) meshRef.current.rotation.z += speed * 0.01;
    }

    if (type === 'float') {
      const amplitude = params.amplitude || 0.5;
      const speed = params.speed || 1;
      meshRef.current.position.y = config.position[1] + Math.sin(t * speed) * amplitude;
    }
  });

  const material = config.material;
  const isTransmissive = material.transmission && material.transmission > 0;
  const isDistorted = material.type === 'shader' || config.animation?.type === 'morph';

  return (
    <mesh
      ref={meshRef}
      position={config.position}
      rotation={config.rotation}
      scale={config.scale}
      geometry={geometry}
    >
      {isTransmissive ? (
        <MeshTransmissionMaterial
          color={material.color || '#ffffff'}
          transmission={material.transmission || 0.9}
          thickness={0.5}
          roughness={material.roughness || 0}
          chromaticAberration={0.02}
        />
      ) : isDistorted ? (
        <MeshDistortMaterial
          color={material.color || '#ffffff'}
          metalness={material.metalness || 0}
          roughness={material.roughness || 0.5}
          distort={0.3}
          speed={2}
        />
      ) : (
        <meshStandardMaterial
          color={material.color || '#ffffff'}
          metalness={material.metalness || 0}
          roughness={material.roughness || 0.5}
          emissive={material.emissive || '#000000'}
        />
      )}
    </mesh>
  );
}

function Particles({ config, seed }: { config: NonNullable<SceneConfig['atmosphere']['particles']>; seed: string }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = config.count;

  const positions = useMemo(() => {
    const rng = createRng(seed + ':particles');
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rng() - 0.5) * config.spread[0];
      pos[i * 3 + 1] = (rng() - 0.5) * config.spread[1];
      pos[i * 3 + 2] = (rng() - 0.5) * config.spread[2];
    }
    return pos;
  }, [count, config.spread, seed]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * config.speed * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={config.size}
        color={config.color}
        transparent
        opacity={config.opacity}
        sizeAttenuation
      />
    </points>
  );
}

function Scene({ blueprint, heroLayout }: Props) {
  const { scene: sceneConfig } = blueprint;
  const pal = COLOR_PALETTES[blueprint.definition.colorMood];
  const still = reducedMotion();

  return (
    <>
      <color attach="background" args={[pal.bg]} />

      {sceneConfig.atmosphere.fog && (
        <fog
          attach="fog"
          args={[
            sceneConfig.atmosphere.fog.color,
            sceneConfig.atmosphere.fog.near,
            sceneConfig.atmosphere.fog.far,
          ]}
        />
      )}

      <ambientLight
        color={sceneConfig.lighting.ambient.color}
        intensity={sceneConfig.lighting.ambient.intensity}
      />
      {/* sky/ground fill so dark palettes never swallow the objects */}
      <hemisphereLight args={[pal.primary, pal.accent, 0.9]} />

      {sceneConfig.lighting.lights.map((light, i) => {
        if (light.type === 'directional') {
          return <directionalLight key={i} color={light.color} intensity={light.intensity * 2.2} position={light.position} />;
        }
        if (light.type === 'point') {
          return <pointLight key={i} color={light.color} intensity={light.intensity * 40} distance={40} position={light.position} />;
        }
        return null;
      })}

      {/* Local studio reflections (no HDR download): metals and glass need something to reflect. */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={[pal.bg]} />
        <Lightformer form="rect" intensity={6} color="#ffffff" position={[0, 6, -2]} rotation-x={Math.PI / 2} scale={[16, 6, 1]} />
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 1, -8]} scale={[14, 3, 1]} />
        <Lightformer form="rect" intensity={4} color={pal.primary} position={[-7, 0, 1]} rotation-y={Math.PI / 2} scale={[10, 6, 1]} />
        <Lightformer form="rect" intensity={4} color={pal.accent} position={[7, 0, 1]} rotation-y={-Math.PI / 2} scale={[10, 6, 1]} />
        <Lightformer form="ring" intensity={4} color="#ffffff" position={[0, -3, 8]} scale={4} />
      </Environment>

      {/* the lone installation piece is modelled huge; keep it inside the frame */}
      <ScrollRig heroLayout={heroLayout} fit={blueprint.definition.archetype === 'installation' ? 0.5 : 1}>
        {sceneConfig.atmosphere.particles && (
          <Particles config={sceneConfig.atmosphere.particles} seed={blueprint.seed} />
        )}

        {sceneConfig.objects.map((obj) => (
          <Float
            key={obj.id}
            speed={still ? 0 : obj.animation?.type === 'float' ? 2 : 0.8}
            rotationIntensity={0.2}
            floatIntensity={obj.animation?.type === 'float' ? 0.5 : 0.15}
          >
            <SceneObject config={obj} still={still} />
          </Float>
        ))}
      </ScrollRig>

      <PostEffects config={sceneConfig.postProcessing} />
    </>
  );
}

export function WebGLExperience({ blueprint, heroLayout }: Props) {
  const { scene: sceneConfig } = blueprint;
  const pal = COLOR_PALETTES[blueprint.definition.colorMood];

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, background: pal.bg }} aria-hidden>
      <Canvas
        camera={{
          position: sceneConfig.camera.position,
          fov: sceneConfig.camera.fov,
          near: 0.1,
          far: 1000,
        }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
        // the page sits on top of the canvas, so listen on the whole document for the cursor
        eventSource={document.getElementById('root')!}
        eventPrefix="client"
      >
        <Scene blueprint={blueprint} heroLayout={heroLayout} />
      </Canvas>
    </div>
  );
}
