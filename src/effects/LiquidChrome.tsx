/**
 * Liquid Chrome Effect — Raymarched chrome metaballs
 *
 * Inspired by ReactBits LiquidChrome background.
 * Creates an interactive liquid metal surface.
 */

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vUv = uv;
  vPosition = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uMouseInfluence;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uSpeed;
uniform float uDistortion;
uniform float uReflectivity;

varying vec2 vUv;
varying vec3 vPosition;

#define PI 3.14159265359
#define MAX_STEPS 64
#define MAX_DIST 100.0
#define SURF_DIST 0.001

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

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;

  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p * frequency);
    amplitude *= 0.5;
    frequency *= 2.0;
  }

  return value;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdSphere(vec3 p, float r) {
  return length(p) - r;
}

float map(vec3 p) {
  float t = uTime * uSpeed;

  vec3 mp = vec3(uMouse * 2.0 - 1.0, 0.0) * uMouseInfluence;

  float d = sdSphere(p - vec3(sin(t * 0.7) * 1.5, cos(t * 0.5) * 1.0, sin(t * 0.3) * 0.5), 0.8);
  d = smin(d, sdSphere(p - vec3(cos(t * 0.5) * 1.2, sin(t * 0.7) * 0.8, cos(t * 0.4) * 0.6), 0.6), 0.5);
  d = smin(d, sdSphere(p - vec3(sin(t * 0.6) * 0.8, cos(t * 0.8) * 1.2, sin(t * 0.5) * 0.7), 0.7), 0.5);
  d = smin(d, sdSphere(p - mp, 0.5 + sin(t) * 0.1), 0.6);

  float noiseVal = fbm(p.xy * 2.0 + t * 0.2) * uDistortion;
  d += noiseVal * 0.15;

  return d;
}

vec3 getNormal(vec3 p) {
  vec2 e = vec2(0.001, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)
  ));
}

float rayMarch(vec3 ro, vec3 rd) {
  float dO = 0.0;

  for (int i = 0; i < MAX_STEPS; i++) {
    vec3 p = ro + rd * dO;
    float dS = map(p);
    dO += dS;
    if (dO > MAX_DIST || dS < SURF_DIST) break;
  }

  return dO;
}

void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  uv.x *= uResolution.x / uResolution.y;

  vec3 ro = vec3(0.0, 0.0, 5.0);
  vec3 rd = normalize(vec3(uv, -1.5));

  float d = rayMarch(ro, rd);

  vec3 col = uColor1 * 0.1;

  if (d < MAX_DIST) {
    vec3 p = ro + rd * d;
    vec3 n = getNormal(p);

    vec3 lightPos = vec3(2.0, 3.0, 4.0);
    vec3 lightDir = normalize(lightPos - p);

    float diff = max(dot(n, lightDir), 0.0);

    vec3 viewDir = normalize(ro - p);
    vec3 reflectDir = reflect(-lightDir, n);
    float spec = pow(max(dot(viewDir, reflectDir), 0.0), 32.0) * uReflectivity;

    vec3 envReflect = reflect(rd, n);
    float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);

    vec3 envColor = mix(uColor2, uColor3, envReflect.y * 0.5 + 0.5);

    col = mix(uColor1 * diff, envColor, fresnel * 0.8);
    col += vec3(spec);
    col += uColor3 * fresnel * 0.3;
  }

  col = pow(col, vec3(0.4545));

  gl_FragColor = vec4(col, 1.0);
}
`;

interface LiquidChromeProps {
  color1?: [number, number, number];
  color2?: [number, number, number];
  color3?: [number, number, number];
  speed?: number;
  distortion?: number;
  reflectivity?: number;
  mouseInfluence?: number;
}

export function LiquidChrome({
  color1 = [0.1, 0.1, 0.15],
  color2 = [0.8, 0.85, 0.9],
  color3 = [0.6, 0.7, 1.0],
  speed = 0.3,
  distortion = 1.0,
  reflectivity = 1.0,
  mouseInfluence = 2.0,
}: LiquidChromeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size, mouse } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseInfluence: { value: mouseInfluence },
      uColor1: { value: new THREE.Vector3(...color1) },
      uColor2: { value: new THREE.Vector3(...color2) },
      uColor3: { value: new THREE.Vector3(...color3) },
      uSpeed: { value: speed },
      uDistortion: { value: distortion },
      uReflectivity: { value: reflectivity },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      if (material.uniforms.uTime) material.uniforms.uTime.value = state.clock.elapsedTime;
      if (material.uniforms.uMouse) material.uniforms.uMouse.value.set(
        (mouse.x + 1) / 2,
        (mouse.y + 1) / 2
      );
      if (material.uniforms.uResolution) material.uniforms.uResolution.value.set(size.width, size.height);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <planeGeometry args={[20, 20]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default LiquidChrome;
