/**
 * Experience Engine — Preview
 *
 * Seed → Experience Blueprint → Rendered Experience
 */

import { useState, useEffect, useMemo, Suspense } from 'react';
import { generateExperience } from './engine/experiences';
import { WebGLExperience } from './renderers';
import { Landing } from './landing/Landing';
import { deriveDesign } from './landing/theme';

function getSeedFromURL(): string {
  if (typeof window === 'undefined') return 'demo';
  const params = new URLSearchParams(window.location.search);
  return params.get('seed') || 'hello';
}

function SeedInput({ seed, onSeedChange }: { seed: string; onSeedChange: (s: string) => void }) {
  const [inputValue, setInputValue] = useState(seed);

  return (
    <div className="seed-bar" style={{
      position: 'fixed',
      bottom: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: '8px',
      zIndex: 1000,
      background: 'rgba(0,0,0,0.8)',
      padding: '8px',
      borderRadius: '12px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.1)',
    }}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSeedChange(inputValue)}
        placeholder="Enter seed..."
        style={{
          padding: '10px 16px',
          width: '180px',
          background: 'rgba(255,255,255,0.1)',
          border: 'none',
          borderRadius: '8px',
          color: 'white',
          fontSize: '14px',
          fontFamily: 'monospace',
        }}
      />
      <button
        onClick={() => onSeedChange(inputValue)}
        style={{
          padding: '10px 16px',
          background: 'rgba(255,255,255,0.2)',
          border: 'none',
          borderRadius: '8px',
          color: 'white',
          cursor: 'pointer',
          fontSize: '14px',
        }}
      >
        Go
      </button>
      <button
        onClick={() => {
          const newSeed = Math.random().toString(36).substring(2, 10);
          setInputValue(newSeed);
          onSeedChange(newSeed);
        }}
        style={{
          padding: '10px 16px',
          background: 'rgba(255,255,255,0.1)',
          border: 'none',
          borderRadius: '8px',
          color: 'white',
          cursor: 'pointer',
          fontSize: '14px',
        }}
      >
        Random
      </button>
    </div>
  );
}

function DebugPanel({ blueprint }: { blueprint: ReturnType<typeof generateExperience> }) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          padding: '8px 12px',
          background: 'rgba(0,0,0,0.6)',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '6px',
          color: 'white',
          cursor: 'pointer',
          fontSize: '12px',
          fontFamily: 'monospace',
          zIndex: 1000,
        }}
      >
        Debug
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      width: '320px',
      maxHeight: '80vh',
      overflow: 'auto',
      background: 'rgba(0,0,0,0.9)',
      border: '1px solid rgba(255,255,255,0.2)',
      borderRadius: '8px',
      padding: '16px',
      color: 'white',
      fontSize: '11px',
      fontFamily: 'monospace',
      zIndex: 1000,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
        <strong>Experience Blueprint</strong>
        <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>×</button>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <div style={{ opacity: 0.5, marginBottom: '4px' }}>ARCHETYPE</div>
        <div style={{ color: '#4ade80' }}>{blueprint.definition.archetype.toUpperCase()}</div>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <div style={{ opacity: 0.5, marginBottom: '4px' }}>SYSTEMS</div>
        <div>Rendering: <span style={{ color: '#60a5fa' }}>{blueprint.definition.rendering}</span></div>
        <div>Camera: <span style={{ color: '#60a5fa' }}>{blueprint.definition.camera}</span></div>
        <div>Interaction: <span style={{ color: '#60a5fa' }}>{blueprint.definition.interaction}</span></div>
        <div>Material: <span style={{ color: '#60a5fa' }}>{blueprint.definition.material}</span></div>
        <div>Motion: <span style={{ color: '#60a5fa' }}>{blueprint.definition.motion}</span></div>
        <div>Typography: <span style={{ color: '#60a5fa' }}>{blueprint.definition.typography}</span></div>
        <div>Color: <span style={{ color: '#60a5fa' }}>{blueprint.definition.colorMood}</span></div>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <div style={{ opacity: 0.5, marginBottom: '4px' }}>BRAND</div>
        <div style={{ color: '#f472b6' }}>{blueprint.brand.name}</div>
        <div style={{ opacity: 0.7, fontSize: '10px' }}>{blueprint.brand.tagline}</div>
        <div style={{ opacity: 0.5, marginTop: '4px' }}>{blueprint.brand.industry}</div>
      </div>

      <div>
        <div style={{ opacity: 0.5, marginBottom: '4px' }}>SCENE</div>
        <div>{blueprint.scene.objects.length} objects</div>
        <div>{blueprint.scene.lighting.lights.length} lights</div>
        <div>{blueprint.scene.atmosphere.particles ? `${blueprint.scene.atmosphere.particles.count} particles` : 'no particles'}</div>
      </div>
    </div>
  );
}

export function App() {
  const [seed, setSeed] = useState(getSeedFromURL);
  const blueprint = useMemo(() => generateExperience(seed), [seed]);
  const design = useMemo(() => deriveDesign(blueprint), [blueprint]);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('seed', seed);
    window.history.replaceState({}, '', url.toString());
    document.title = `${blueprint.brand.name} — ${blueprint.brand.tagline}`;
  }, [seed, blueprint]);

  return (
    <Suspense fallback={
      <div style={{
        width: '100vw',
        height: '100vh',
        background: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontFamily: 'system-ui',
      }}>
        Loading experience...
      </div>
    }>
      <WebGLExperience blueprint={blueprint} heroLayout={design.hero} />
      <Landing key={seed} blueprint={blueprint} design={design} />
      <SeedInput seed={seed} onSeedChange={setSeed} />
      <DebugPanel blueprint={blueprint} />
    </Suspense>
  );
}

export default App;
