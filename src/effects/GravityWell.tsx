/**
 * Gravity Well Effect — Spacetime distortion shader
 *
 * Creates a black hole effect where UI elements and
 * particles orbit and bend around a gravitational center.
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
uniform vec3 uAccretionColor;
uniform float uDistortion;
uniform float uEventHorizon;
uniform float uAccretionSpeed;

varying vec2 vUv;

#define PI 3.14159265359
#define STAR_COUNT 200.0

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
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

vec2 gravitationalLens(vec2 uv, vec2 center, float mass) {
  vec2 delta = uv - center;
  float dist = length(delta);

  if (dist < 0.001) return uv;

  float bendAmount = mass / (dist * dist + 0.1);
  bendAmount = min(bendAmount, 2.0);

  vec2 bentUv = uv - normalize(delta) * bendAmount * 0.1;

  return bentUv;
}

float accretionDisk(vec2 uv, vec2 center, float time) {
  vec2 delta = uv - center;
  float dist = length(delta);
  float angle = atan(delta.y, delta.x);

  float innerRadius = uEventHorizon * 1.5;
  float outerRadius = uEventHorizon * 4.0;

  if (dist < innerRadius || dist > outerRadius) return 0.0;

  float normalizedDist = (dist - innerRadius) / (outerRadius - innerRadius);

  float spiral = fract(angle / (2.0 * PI) - time * uAccretionSpeed + normalizedDist * 2.0);
  spiral = smoothstep(0.0, 0.5, spiral) * smoothstep(1.0, 0.5, spiral);

  float diskNoise = noise(vec2(angle * 3.0, dist * 10.0 - time * 2.0));
  spiral *= 0.5 + diskNoise * 0.5;

  float fade = smoothstep(0.0, 0.3, normalizedDist) * smoothstep(1.0, 0.7, normalizedDist);

  return spiral * fade;
}

float photonSphere(vec2 uv, vec2 center) {
  float dist = length(uv - center);
  float ring = smoothstep(uEventHorizon * 1.4, uEventHorizon * 1.5, dist) *
               smoothstep(uEventHorizon * 1.6, uEventHorizon * 1.5, dist);
  return ring * 2.0;
}

void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;

  vec2 center = (uMouse * 2.0 - 1.0) * vec2(aspect, 1.0) * 0.5;

  vec2 lensedUv = gravitationalLens(uv, center, uDistortion);

  vec3 col = vec3(0.0);

  for (float i = 0.0; i < STAR_COUNT; i++) {
    vec2 starUv = hash2(vec2(i, i * 1.234)) * 2.0 - 1.0;
    starUv.x *= aspect;

    vec2 lensedStar = gravitationalLens(starUv, center, uDistortion * 0.5);

    float distToStar = length(lensedUv - lensedStar);
    float twinkle = 0.5 + 0.5 * sin(uTime * (1.0 + hash(vec2(i))) * 2.0);

    float brightness = 0.003 / (distToStar + 0.003);
    brightness *= twinkle;
    brightness *= hash(vec2(i * 2.0, i));

    col += mix(uColor1, uColor2, hash(vec2(i, 0.0))) * brightness;
  }

  float disk = accretionDisk(uv, center, uTime);
  vec3 diskColor = uAccretionColor * disk;

  float temp = 1.0 - length(uv - center) / (uEventHorizon * 4.0);
  temp = clamp(temp, 0.0, 1.0);
  diskColor = mix(diskColor, vec3(1.0, 0.9, 0.7), temp * disk);

  col += diskColor;

  float photon = photonSphere(uv, center);
  col += vec3(1.0, 0.95, 0.9) * photon;

  float distToCenter = length(uv - center);
  float eventHorizonMask = smoothstep(uEventHorizon, uEventHorizon * 0.8, distToCenter);
  col *= 1.0 - eventHorizonMask;

  float vignette = 1.0 - length(uv) * 0.3;
  col *= vignette;

  col = 1.0 - exp(-col * 1.5);

  gl_FragColor = vec4(col, 1.0);
}
`;

interface GravityWellProps {
  color1?: [number, number, number];
  color2?: [number, number, number];
  accretionColor?: [number, number, number];
  distortion?: number;
  eventHorizon?: number;
  accretionSpeed?: number;
}

export function GravityWell({
  color1 = [0.6, 0.7, 1.0],
  color2 = [1.0, 0.8, 0.6],
  accretionColor = [1.0, 0.5, 0.2],
  distortion = 1.0,
  eventHorizon = 0.15,
  accretionSpeed = 0.3,
}: GravityWellProps) {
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
      uAccretionColor: { value: new THREE.Vector3(...accretionColor) },
      uDistortion: { value: distortion },
      uEventHorizon: { value: eventHorizon },
      uAccretionSpeed: { value: accretionSpeed },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      if (material.uniforms.uTime) material.uniforms.uTime.value = state.clock.elapsedTime;

      smoothMouse.current.lerp(
        new THREE.Vector2((mouse.x + 1) / 2, (mouse.y + 1) / 2),
        0.03
      );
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

export default GravityWell;
