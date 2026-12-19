/**
 * Scene Renderer — Renders complete 3D experiences
 *
 * Not backgrounds with text. Real scenes with depth.
 */

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload, Html, useProgress } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

import { LiquidChromeScene } from '../scenes/LiquidChromeScene';
import { CosmicScene } from '../scenes/CosmicScene';
import { CyberGridScene } from '../scenes/CyberGridScene';
import type { WorldBlueprint } from '../core/world/blueprints';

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
        <div style={{
          width: '60px',
          height: '60px',
          border: '2px solid rgba(255,255,255,0.1)',
          borderTopColor: 'white',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 16px',
        }} />
        <div>{Math.round(progress)}%</div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </Html>
  );
}

interface SceneRendererProps {
  blueprint: WorldBlueprint;
  content: {
    title: string;
    subtitle: string;
    cta: string;
  };
  palette: {
    primary: [number, number, number];
    accent: [number, number, number];
    background: [number, number, number];
  };
}

function SceneSelector({ blueprint, content, palette }: SceneRendererProps) {
  const category = blueprint.category;
  const shader = blueprint.shader;

  if (shader === 'liquid-chrome' || category === 'fluid') {
    return <LiquidChromeScene content={content} palette={palette} />;
  }

  if (category === 'cosmic' || shader === 'gravity-well' || shader === 'aurora' || shader === 'stars') {
    return <CosmicScene content={content} palette={palette} />;
  }

  if (category === 'digital' || shader === 'grid-distort' || blueprint.theme === 'neon-cyber') {
    return <CyberGridScene content={content} palette={palette} />;
  }

  if (category === 'nature' || shader === 'neural-network') {
    return <CosmicScene content={content} palette={palette} />;
  }

  return <LiquidChromeScene content={content} palette={palette} />;
}

function PostProcessing({ blueprint }: { blueprint: WorldBlueprint }) {
  const intensity = blueprint.postFx === 'cinematic-bloom' ? 1.5 :
                   blueprint.postFx === 'subtle-glow' ? 0.5 :
                   blueprint.postFx === 'chromatic-split' ? 0.8 : 1;

  const chromatic = blueprint.postFx === 'chromatic-split' ? 0.003 :
                    blueprint.postFx === 'glitch-heavy' ? 0.005 : 0.001;

  return (
    <EffectComposer>
      <Bloom
        intensity={intensity}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        radius={0.8}
      />
      <ChromaticAberration
        offset={new THREE.Vector2(chromatic, chromatic)}
        blendFunction={BlendFunction.NORMAL}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette
        darkness={0.4}
        offset={0.3}
      />
    </EffectComposer>
  );
}

export function SceneRenderer({ blueprint, content, palette }: SceneRendererProps) {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={<Loader />}>
          <SceneSelector blueprint={blueprint} content={content} palette={palette} />
          <PostProcessing blueprint={blueprint} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default SceneRenderer;
