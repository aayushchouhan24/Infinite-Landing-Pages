/**
 * Grid Distort Effect — Wireframe grid with distortion
 *
 * Creates a perspective grid that warps based on cursor position.
 * Perfect for synthwave, cyber, and digital aesthetics.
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
uniform vec3 uGridColor;
uniform vec3 uGlowColor;
uniform vec3 uBackgroundColor;
uniform float uGridSize;
uniform float uDistortAmount;
uniform float uPerspective;
uniform float uGlowIntensity;

varying vec2 vUv;

float grid(vec2 uv, float size, float thickness) {
  vec2 grid = abs(fract(uv * size - 0.5) - 0.5) / fwidth(uv * size);
  float line = min(grid.x, grid.y);
  return 1.0 - min(line, 1.0);
}

void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;

  vec2 mouseOffset = (uMouse - 0.5) * uDistortAmount;

  float perspective = 1.0 + (1.0 - vUv.y) * uPerspective;
  uv.x *= perspective;
  uv.y = (uv.y + 1.0) / perspective - 0.5;

  float dist = length(uv - mouseOffset * 2.0);
  float distort = sin(dist * 3.0 - uTime * 2.0) * 0.1 * uDistortAmount;
  uv += normalize(uv - mouseOffset) * distort;

  float g = grid(uv, uGridSize, 1.0);

  float mouseGlow = exp(-dist * 2.0) * uGlowIntensity;
  float horizonGlow = exp(-(1.0 - vUv.y) * 3.0) * 0.5;

  vec3 col = uBackgroundColor;
  col = mix(col, uGridColor, g * 0.8);
  col += uGlowColor * mouseGlow;
  col += uGlowColor * horizonGlow * g;

  float scanline = sin(vUv.y * uResolution.y * 0.5) * 0.03;
  col -= scanline;

  gl_FragColor = vec4(col, 1.0);
}
`;

interface GridDistortProps {
  gridColor?: [number, number, number];
  glowColor?: [number, number, number];
  backgroundColor?: [number, number, number];
  gridSize?: number;
  distortAmount?: number;
  perspective?: number;
  glowIntensity?: number;
}

export function GridDistort({
  gridColor = [0.2, 0.8, 1.0],
  glowColor = [1.0, 0.2, 0.8],
  backgroundColor = [0.02, 0.02, 0.05],
  gridSize = 10,
  distortAmount = 0.5,
  perspective = 2.0,
  glowIntensity = 1.5,
}: GridDistortProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size, mouse } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uGridColor: { value: new THREE.Vector3(...gridColor) },
      uGlowColor: { value: new THREE.Vector3(...glowColor) },
      uBackgroundColor: { value: new THREE.Vector3(...backgroundColor) },
      uGridSize: { value: gridSize },
      uDistortAmount: { value: distortAmount },
      uPerspective: { value: perspective },
      uGlowIntensity: { value: glowIntensity },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;

      smoothMouse.current.lerp(
        new THREE.Vector2((mouse.x + 1) / 2, (mouse.y + 1) / 2),
        0.05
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

export default GridDistort;
