/**
 * Wave Pattern Effect — Flowing wave animations
 *
 * Creates smooth, undulating wave patterns.
 * Used for water, silk, and organic surfaces.
 */

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uWaveCount;
uniform float uWaveSpeed;
uniform float uWaveAmplitude;

varying vec2 vUv;

#define PI 3.14159265359

float wave(vec2 uv, float freq, float amp, float speed, float phase) {
  return sin(uv.x * freq + uTime * speed + phase) * amp;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;

  vec2 mouseInfluence = (uMouse - 0.5);
  float mouseEffect = length(mouseInfluence) * 0.5;

  float y = 0.0;
  for (float i = 1.0; i <= 8.0; i++) {
    float freq = uWaveCount * i * 0.5;
    float amp = uWaveAmplitude / i;
    float speed = uWaveSpeed * (1.0 + i * 0.2);
    float phase = i * PI * 0.5 + mouseInfluence.x * 2.0;

    y += wave(uv, freq, amp, speed, phase);
  }

  float dist = abs(uv.y - 0.5 - y);
  float line = smoothstep(0.02, 0.0, dist);

  float gradient = smoothstep(0.0, 1.0, uv.y + y * 0.5);
  gradient = pow(gradient, 1.5);

  vec3 col = mix(uColor1, uColor2, gradient);
  col = mix(col, uColor3, line);

  float highlight = smoothstep(0.01, 0.0, dist) * 0.5;
  col += vec3(highlight);

  float vignette = 1.0 - length(vUv - 0.5) * 0.3;
  col *= vignette;

  gl_FragColor = vec4(col, 1.0);
}
`;

interface WavePatternProps {
  color1?: [number, number, number];
  color2?: [number, number, number];
  color3?: [number, number, number];
  waveCount?: number;
  waveSpeed?: number;
  waveAmplitude?: number;
}

export function WavePattern({
  color1 = [0.05, 0.1, 0.2],
  color2 = [0.1, 0.3, 0.5],
  color3 = [0.3, 0.6, 0.8],
  waveCount = 3,
  waveSpeed = 1.0,
  waveAmplitude = 0.1,
}: WavePatternProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size, mouse } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uColor1: { value: new THREE.Vector3(...color1) },
      uColor2: { value: new THREE.Vector3(...color2) },
      uColor3: { value: new THREE.Vector3(...color3) },
      uWaveCount: { value: waveCount },
      uWaveSpeed: { value: waveSpeed },
      uWaveAmplitude: { value: waveAmplitude },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;

      smoothMouse.current.lerp(
        new THREE.Vector2((mouse.x + 1) / 2, (mouse.y + 1) / 2),
        0.03
      );

      if (material.uniforms.uTime) material.uniforms.uTime.value = state.clock.elapsedTime;
      if (material.uniforms.uMouse) material.uniforms.uMouse.value.copy(smoothMouse.current);
      if (material.uniforms.uResolution) material.uniforms.uResolution.value.set(size.width, size.height);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -10]}>
      <planeGeometry args={[30, 30]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default WavePattern;
