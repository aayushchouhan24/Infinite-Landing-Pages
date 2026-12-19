/**
 * Particle Field — GPU-accelerated particle system
 *
 * Interactive particles that respond to cursor movement.
 * Supports multiple particle types and behaviors.
 */

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
uniform float uTime;
uniform float uSize;
uniform vec2 uMouse;
uniform float uMouseInfluence;
uniform float uSpeed;

attribute float aScale;
attribute float aPhase;
attribute vec3 aVelocity;

varying float vAlpha;
varying float vScale;

#define PI 3.14159265359

void main() {
  vec3 pos = position;

  pos += aVelocity * uTime * uSpeed;

  pos.x = mod(pos.x + 50.0, 100.0) - 50.0;
  pos.y = mod(pos.y + 50.0, 100.0) - 50.0;
  pos.z = mod(pos.z + 50.0, 100.0) - 50.0;

  vec3 mousePos = vec3(uMouse.x * 20.0 - 10.0, uMouse.y * 20.0 - 10.0, 0.0);
  vec3 toMouse = mousePos - pos;
  float distToMouse = length(toMouse);

  float influence = smoothstep(uMouseInfluence * 2.0, 0.0, distToMouse);
  pos += normalize(toMouse) * influence * 2.0;

  float wave = sin(uTime * 2.0 + aPhase + pos.x * 0.1) * 0.5;
  pos.y += wave;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

  float sizeAttenuation = 300.0 / -mvPosition.z;
  gl_PointSize = uSize * aScale * sizeAttenuation;
  gl_PointSize = clamp(gl_PointSize, 1.0, 50.0);

  vAlpha = smoothstep(100.0, 20.0, -mvPosition.z);
  vScale = aScale;

  gl_Position = projectionMatrix * mvPosition;
}
`;

const fragmentShader = `
uniform vec3 uColor;
uniform float uGlow;

varying float vAlpha;
varying float vScale;

void main() {
  vec2 center = gl_PointCoord - 0.5;
  float dist = length(center);

  if (dist > 0.5) discard;

  float alpha = smoothstep(0.5, 0.0, dist);
  alpha *= vAlpha;

  float glow = exp(-dist * 4.0) * uGlow;

  vec3 col = uColor + vec3(glow);

  gl_FragColor = vec4(col, alpha);
}
`;

interface ParticleFieldProps {
  count?: number;
  size?: number;
  color?: [number, number, number];
  speed?: number;
  mouseInfluence?: number;
  glow?: number;
  spread?: number;
}

export function ParticleField({
  count = 2000,
  size = 4,
  color = [1.0, 1.0, 1.0],
  speed = 0.5,
  mouseInfluence = 5,
  glow = 0.5,
  spread = 50,
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { mouse } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0.5, 0.5));

  const [positions, scales, phases, velocities] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      positions[i3] = (Math.random() - 0.5) * spread * 2;
      positions[i3 + 1] = (Math.random() - 0.5) * spread * 2;
      positions[i3 + 2] = (Math.random() - 0.5) * spread * 2;

      scales[i] = 0.5 + Math.random() * 1.5;
      phases[i] = Math.random() * Math.PI * 2;

      velocities[i3] = (Math.random() - 0.5) * 0.5;
      velocities[i3 + 1] = Math.random() * 0.2;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.5;
    }

    return [positions, scales, phases, velocities];
  }, [count, spread]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: size },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseInfluence: { value: mouseInfluence },
      uSpeed: { value: speed },
      uColor: { value: new THREE.Vector3(...color) },
      uGlow: { value: glow },
    }),
    []
  );

  useFrame((state) => {
    if (pointsRef.current) {
      const material = pointsRef.current.material as THREE.ShaderMaterial;
      if (material.uniforms.uTime) material.uniforms.uTime.value = state.clock.elapsedTime;

      smoothMouse.current.lerp(
        new THREE.Vector2((mouse.x + 1) / 2, (mouse.y + 1) / 2),
        0.05
      );
      if (material.uniforms.uMouse) material.uniforms.uMouse.value.copy(smoothMouse.current);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aScale"
          args={[scales, 1]}
        />
        <bufferAttribute
          attach="attributes-aPhase"
          args={[phases, 1]}
        />
        <bufferAttribute
          attach="attributes-aVelocity"
          args={[velocities, 3]}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default ParticleField;
