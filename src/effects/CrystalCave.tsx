/**
 * Crystal Cave Effect — Refractive crystal formations
 *
 * Creates luminous crystal structures that refract
 * cursor-controlled light into prismatic colors.
 */

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;

void main() {
  vUv = uv;
  vPosition = position;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uCrystalDensity;
uniform float uGlowIntensity;

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;

#define PI 3.14159265359

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float voronoi(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);

  float minDist = 1.0;
  vec2 minPoint = vec2(0.0);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 point = hash(i + neighbor) * vec2(0.8) + 0.1;
      point += neighbor;

      float dist = length(f - point);
      if (dist < minDist) {
        minDist = dist;
        minPoint = point;
      }
    }
  }

  return minDist;
}

float crystal(vec2 uv, float time) {
  float v1 = voronoi(uv * uCrystalDensity);
  float v2 = voronoi(uv * uCrystalDensity * 2.0 + 100.0);

  float edge = smoothstep(0.0, 0.05, v1) * smoothstep(0.15, 0.05, v1);
  float inner = smoothstep(0.15, 0.0, v1);

  float facets = step(0.5, fract(v2 * 5.0 + time * 0.2));

  return edge * 0.5 + inner * 0.3 + facets * inner * 0.2;
}

vec3 prismColor(float t, float time) {
  t = fract(t + time * 0.1);
  vec3 col;
  col.r = smoothstep(0.0, 0.3, t) * smoothstep(0.5, 0.3, t) +
          smoothstep(0.8, 1.0, t);
  col.g = smoothstep(0.2, 0.5, t) * smoothstep(0.7, 0.5, t);
  col.b = smoothstep(0.5, 0.7, t) * smoothstep(1.0, 0.7, t) +
          smoothstep(0.0, 0.2, t);
  return col;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;

  vec2 lightPos = uMouse * vec2(aspect, 1.0);
  vec2 toLight = lightPos - uv;
  float lightDist = length(toLight);
  float lightAngle = atan(toLight.y, toLight.x);

  float c = crystal(uv, uTime);

  float dispersion = noise(uv * 10.0 + uTime * 0.5) * 0.5;
  vec3 prism = prismColor(lightAngle / (2.0 * PI) + dispersion, uTime);

  float lightIntensity = 1.0 / (lightDist * 2.0 + 0.5);
  lightIntensity *= uGlowIntensity;

  vec3 baseColor = mix(uColor1, uColor2, c);
  vec3 litColor = baseColor + prism * c * lightIntensity;

  float sparkle = pow(noise(uv * 50.0 + uTime), 10.0) * c;
  litColor += vec3(sparkle) * lightIntensity;

  float vignette = 1.0 - length(vUv - 0.5) * 0.8;
  litColor *= vignette;

  litColor = 1.0 - exp(-litColor * 2.0);

  gl_FragColor = vec4(litColor, 1.0);
}
`;

interface CrystalCaveProps {
  color1?: [number, number, number];
  color2?: [number, number, number];
  crystalDensity?: number;
  glowIntensity?: number;
}

export function CrystalCave({
  color1 = [0.1, 0.05, 0.2],
  color2 = [0.3, 0.2, 0.5],
  crystalDensity = 4.0,
  glowIntensity = 2.0,
}: CrystalCaveProps) {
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
      uCrystalDensity: { value: crystalDensity },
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

export default CrystalCave;
