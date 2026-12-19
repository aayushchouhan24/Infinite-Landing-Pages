/**
 * Aurora Effect — Northern lights shader
 *
 * Creates flowing, ethereal aurora borealis effect
 * with cursor interaction.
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
uniform float uSpeed;
uniform float uIntensity;
uniform float uWaveCount;

varying vec2 vUv;

#define PI 3.14159265359

float hash(float n) {
  return fract(sin(n) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  float n = i.x + i.y * 57.0;
  return mix(
    mix(hash(n), hash(n + 1.0), f.x),
    mix(hash(n + 57.0), hash(n + 58.0), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));

  for (int i = 0; i < 6; i++) {
    value += amplitude * noise(p);
    p = rot * p * 2.0;
    amplitude *= 0.5;
  }

  return value;
}

float aurora(vec2 uv, float time, float offset) {
  float wave = 0.0;

  for (float i = 1.0; i <= uWaveCount; i++) {
    float freq = 0.5 + i * 0.3;
    float amp = 0.15 / i;
    float phase = offset + i * 0.7;

    wave += amp * sin(uv.x * freq * PI + time * uSpeed + phase);
    wave += amp * 0.5 * sin(uv.x * freq * 2.0 * PI - time * uSpeed * 0.7 + phase * 1.3);
  }

  float noiseVal = fbm(vec2(uv.x * 3.0, time * 0.2 + offset)) * 0.3;
  wave += noiseVal;

  float dist = abs(uv.y - 0.5 - wave);
  float glow = 0.02 / (dist + 0.02);

  glow *= smoothstep(0.0, 0.3, uv.y) * smoothstep(1.0, 0.7, uv.y);

  return glow * uIntensity;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;

  float time = uTime;

  vec2 mouseEffect = (uMouse - 0.5) * 0.3;
  uv += mouseEffect * (1.0 - abs(uv.y - 0.5) * 2.0);

  float a1 = aurora(uv, time, 0.0);
  float a2 = aurora(uv + vec2(0.0, 0.1), time * 0.8, 2.0);
  float a3 = aurora(uv + vec2(0.0, -0.1), time * 1.2, 4.0);

  vec3 col = vec3(0.0);
  col += uColor1 * a1;
  col += uColor2 * a2;
  col += uColor3 * a3;

  float gradient = smoothstep(0.0, 0.5, uv.y / aspect);
  col *= gradient;

  float stars = 0.0;
  for (float i = 0.0; i < 50.0; i++) {
    vec2 starPos = vec2(
      hash(i * 1.234),
      hash(i * 2.345)
    );
    starPos.x *= aspect;

    float starDist = length(uv - starPos);
    float twinkle = 0.5 + 0.5 * sin(time * (1.0 + hash(i)) + i);
    stars += 0.001 / (starDist + 0.001) * twinkle * 0.3;
  }
  col += vec3(stars);

  col = 1.0 - exp(-col * 2.0);

  gl_FragColor = vec4(col, 1.0);
}
`;

interface AuroraProps {
  color1?: [number, number, number];
  color2?: [number, number, number];
  color3?: [number, number, number];
  speed?: number;
  intensity?: number;
  waveCount?: number;
}

export function Aurora({
  color1 = [0.0, 1.0, 0.5],
  color2 = [0.0, 0.5, 1.0],
  color3 = [0.5, 0.0, 1.0],
  speed = 0.5,
  intensity = 1.0,
  waveCount = 5.0,
}: AuroraProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size, mouse } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uColor1: { value: new THREE.Vector3(...color1) },
      uColor2: { value: new THREE.Vector3(...color2) },
      uColor3: { value: new THREE.Vector3(...color3) },
      uSpeed: { value: speed },
      uIntensity: { value: intensity },
      uWaveCount: { value: waveCount },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      if (material.uniforms.uTime) material.uniforms.uTime.value = state.clock.elapsedTime;
      if (material.uniforms.uMouse) material.uniforms.uMouse.value.lerp(
        new THREE.Vector2((mouse.x + 1) / 2, (mouse.y + 1) / 2),
        0.05
      );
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

export default Aurora;
