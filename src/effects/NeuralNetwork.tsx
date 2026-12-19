/**
 * Neural Network Effect — Bioluminescent synaptic connections
 *
 * Creates a living network of glowing nodes and connections
 * that respond to cursor movement.
 */

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const nodeVertexShader = `
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseInfluence;

attribute float aPhase;
attribute float aScale;

varying float vAlpha;
varying float vScale;

void main() {
  vec3 pos = position;

  float wave = sin(uTime * 2.0 + aPhase) * 0.3;
  pos.y += wave;

  vec3 mousePos = vec3(uMouse.x * 20.0 - 10.0, uMouse.y * 20.0 - 10.0, 0.0);
  float distToMouse = length(mousePos - pos);
  float influence = smoothstep(uMouseInfluence, 0.0, distToMouse);

  pos += normalize(mousePos - pos) * influence * 1.5;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

  float sizeAttenuation = 200.0 / -mvPosition.z;
  gl_PointSize = aScale * 15.0 * sizeAttenuation * (1.0 + influence * 0.5);
  gl_PointSize = clamp(gl_PointSize, 2.0, 30.0);

  vAlpha = smoothstep(80.0, 10.0, -mvPosition.z) * (0.5 + influence * 0.5);
  vScale = aScale;

  gl_Position = projectionMatrix * mvPosition;
}
`;

const nodeFragmentShader = `
uniform vec3 uColor;
uniform float uGlow;
uniform float uTime;

varying float vAlpha;
varying float vScale;

void main() {
  vec2 center = gl_PointCoord - 0.5;
  float dist = length(center);

  if (dist > 0.5) discard;

  float core = smoothstep(0.3, 0.0, dist);
  float glow = exp(-dist * 3.0) * uGlow;
  float pulse = 0.8 + 0.2 * sin(uTime * 3.0 + vScale * 10.0);

  vec3 col = uColor * (core + glow) * pulse;
  float alpha = (core * 0.8 + glow * 0.5) * vAlpha;

  gl_FragColor = vec4(col, alpha);
}
`;

const lineVertexShader = `
uniform float uTime;

attribute float aOpacity;

varying float vOpacity;

void main() {
  vOpacity = aOpacity * (0.3 + 0.2 * sin(uTime * 2.0 + position.x));

  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const lineFragmentShader = `
uniform vec3 uColor;

varying float vOpacity;

void main() {
  gl_FragColor = vec4(uColor, vOpacity * 0.3);
}
`;

interface NeuralNetworkProps {
  nodeCount?: number;
  connectionDistance?: number;
  color?: [number, number, number];
  spread?: number;
  mouseInfluence?: number;
  glow?: number;
}

export function NeuralNetwork({
  nodeCount = 150,
  connectionDistance = 5,
  color = [0.2, 1.0, 0.5],
  spread = 20,
  mouseInfluence = 8,
  glow = 1.0,
}: NeuralNetworkProps) {
  const nodesRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const { mouse } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0.5, 0.5));

  const [nodePositions, nodePhases, nodeScales] = useMemo(() => {
    const positions = new Float32Array(nodeCount * 3);
    const phases = new Float32Array(nodeCount);
    const scales = new Float32Array(nodeCount);

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * spread * 2;
      positions[i3 + 1] = (Math.random() - 0.5) * spread * 2;
      positions[i3 + 2] = (Math.random() - 0.5) * spread;

      phases[i] = Math.random() * Math.PI * 2;
      scales[i] = 0.5 + Math.random() * 1;
    }

    return [positions, phases, scales];
  }, [nodeCount, spread]);

  const [linePositions, lineOpacities] = useMemo(() => {
    const positions: number[] = [];
    const opacities: number[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const x1 = nodePositions[i * 3]!;
      const y1 = nodePositions[i * 3 + 1]!;
      const z1 = nodePositions[i * 3 + 2]!;

      for (let j = i + 1; j < nodeCount; j++) {
        const x2 = nodePositions[j * 3]!;
        const y2 = nodePositions[j * 3 + 1]!;
        const z2 = nodePositions[j * 3 + 2]!;

        const dx = x2 - x1;
        const dy = y2 - y1;
        const dz = z2 - z1;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < connectionDistance) {
          positions.push(x1, y1, z1, x2, y2, z2);
          const opacity = 1 - dist / connectionDistance;
          opacities.push(opacity, opacity);
        }
      }
    }

    return [new Float32Array(positions), new Float32Array(opacities)];
  }, [nodePositions, nodeCount, connectionDistance]);

  const nodeUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseInfluence: { value: mouseInfluence },
      uColor: { value: new THREE.Vector3(...color) },
      uGlow: { value: glow },
    }),
    []
  );

  const lineUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Vector3(...color) },
    }),
    []
  );

  useFrame((state) => {
    smoothMouse.current.lerp(
      new THREE.Vector2((mouse.x + 1) / 2, (mouse.y + 1) / 2),
      0.05
    );

    if (nodesRef.current) {
      const material = nodesRef.current.material as THREE.ShaderMaterial;
      if (material.uniforms.uTime) material.uniforms.uTime.value = state.clock.elapsedTime;
      if (material.uniforms.uMouse) material.uniforms.uMouse.value.copy(smoothMouse.current);
    }

    if (linesRef.current) {
      const material = linesRef.current.material as THREE.ShaderMaterial;
      if (material.uniforms.uTime) material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          <bufferAttribute attach="attributes-aOpacity" args={[lineOpacities, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={lineVertexShader}
          fragmentShader={lineFragmentShader}
          uniforms={lineUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      <points ref={nodesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          <bufferAttribute attach="attributes-aPhase" args={[nodePhases, 1]} />
          <bufferAttribute attach="attributes-aScale" args={[nodeScales, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={nodeVertexShader}
          fragmentShader={nodeFragmentShader}
          uniforms={nodeUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default NeuralNetwork;
