/**
 * Cyber Grid Scene — Synthwave/retrowave aesthetic
 *
 * Neon grid, mountains, sun, 80s vibes.
 */

import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';

interface CyberGridSceneProps {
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

function NeonGrid() {
  const gridRef = useRef<THREE.Mesh>(null);
  const { mouse } = useThree();

  const gridMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color('#ff00ff') },
        uColor2: { value: new THREE.Color('#00ffff') },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        void main() {
          vUv = uv;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        varying vec2 vUv;
        varying vec3 vPosition;

        void main() {
          vec2 grid = abs(fract(vUv * 20.0 - 0.5) - 0.5) / fwidth(vUv * 20.0);
          float line = min(grid.x, grid.y);
          float gridLine = 1.0 - min(line, 1.0);

          float dist = length(vUv - 0.5);
          float fade = smoothstep(0.6, 0.0, dist);

          float scroll = fract(vUv.y * 5.0 - uTime * 0.5);
          vec3 color = mix(uColor1, uColor2, scroll);

          float alpha = gridLine * fade * 0.8;
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    });
  }, []);

  useFrame((state) => {
    if (gridMaterial && gridMaterial.uniforms.uTime) {
      gridMaterial.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (gridRef.current) {
      gridRef.current.rotation.y = mouse.x * 0.05;
    }
  });

  return (
    <mesh
      ref={gridRef}
      rotation={[-Math.PI / 2.5, 0, 0]}
      position={[0, -2, -5]}
      material={gridMaterial}
    >
      <planeGeometry args={[30, 20, 1, 1]} />
    </mesh>
  );
}

function NeonSun() {
  const sunRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (glowRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime) * 0.05;
      glowRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={sunRef} position={[0, 1, -15]}>
      <mesh>
        <circleGeometry args={[3, 64]} />
        <meshBasicMaterial color="#ff6b00" />
      </mesh>

      <mesh ref={glowRef}>
        <circleGeometry args={[3.5, 64]} />
        <meshBasicMaterial
          color="#ff00ff"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {[0, 0.3, 0.5, 0.65, 0.8].map((y, i) => (
        <mesh key={i} position={[0, -3 * y, 0.01]}>
          <planeGeometry args={[6, 0.1]} />
          <meshBasicMaterial color="#020208" />
        </mesh>
      ))}
    </group>
  );
}

function NeonMountains() {
  const mountainsRef = useRef<THREE.Group>(null);

  const mountainGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-15, 0);

    const peaks = [
      [-12, 3], [-10, 1], [-7, 5], [-4, 2], [-1, 6],
      [2, 3], [5, 7], [8, 2], [11, 4], [15, 0]
    ];

    peaks.forEach(([x, y]) => shape.lineTo(x!, y!));
    shape.lineTo(15, 0);
    shape.lineTo(-15, 0);

    return new THREE.ShapeGeometry(shape);
  }, []);

  return (
    <group ref={mountainsRef} position={[0, -2, -10]}>
      <mesh geometry={mountainGeometry}>
        <meshBasicMaterial color="#1a0a2e" />
      </mesh>

      <lineSegments position={[0, 0, 0.01]}>
        <edgesGeometry args={[mountainGeometry]} />
        <lineBasicMaterial color="#ff00ff" linewidth={2} />
      </lineSegments>
    </group>
  );
}

function NeonText({ text, position, size = 1, color = '#00ffff' }: { text: string; position: [number, number, number]; size?: number; color?: string }) {
  const textRef = useRef<THREE.Mesh>(null);
  const [visible, setVisible] = useState(false);
  const { mouse } = useThree();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (textRef.current && visible) {
      gsap.fromTo(
        textRef.current.position,
        { z: position[2] - 3 },
        { z: position[2], duration: 1, ease: 'power2.out' }
      );
      gsap.fromTo(
        textRef.current,
        { fillOpacity: 0 },
        { fillOpacity: 1, duration: 0.8, ease: 'power2.out' }
      );
    }
  }, [visible, position]);

  useFrame(() => {
    if (!textRef.current) return;
    textRef.current.rotation.y = mouse.x * 0.05;
  });

  if (!visible) return null;

  return (
    <group>
      <Text
        ref={textRef}
        position={position}
        fontSize={size}
        maxWidth={15}
        lineHeight={1}
        letterSpacing={0.1}
        textAlign="center"
        font="/fonts/inter-bold.woff"
        anchorX="center"
        anchorY="middle"
      >
        {text}
        <meshBasicMaterial color={color} />
      </Text>

      <Text
        position={[position[0] + 0.02, position[1] - 0.02, position[2] - 0.01]}
        fontSize={size}
        maxWidth={15}
        lineHeight={1}
        letterSpacing={0.1}
        textAlign="center"
        font="/fonts/inter-bold.woff"
        anchorX="center"
        anchorY="middle"
      >
        {text}
        <meshBasicMaterial color="#ff00ff" transparent opacity={0.5} />
      </Text>
    </group>
  );
}

function NeonSubtitle({ text, position }: { text: string; position: [number, number, number] }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <Text
      position={position}
      fontSize={0.25}
      maxWidth={10}
      lineHeight={1.3}
      letterSpacing={0.05}
      textAlign="center"
      font="/fonts/inter-regular.woff"
      anchorX="center"
      anchorY="middle"
    >
      {text}
      <meshBasicMaterial color="#ff88ff" transparent opacity={0.9} />
    </Text>
  );
}

function NeonCTA({ text, position }: { text: string; position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1300);
    return () => clearTimeout(timer);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const pulse = hovered ? 1.1 : 1 + Math.sin(state.clock.elapsedTime * 4) * 0.03;
    groupRef.current.scale.setScalar(pulse);
  });

  if (!visible) return null;

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <mesh>
        <planeGeometry args={[3, 0.8]} />
        <meshBasicMaterial color="#1a0a2e" />
      </mesh>

      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(3, 0.8)]} />
        <lineBasicMaterial color={hovered ? '#00ffff' : '#ff00ff'} />
      </lineSegments>

      <Text
        position={[0, 0, 0.01]}
        fontSize={0.25}
        letterSpacing={0.15}
        font="/fonts/inter-bold.woff"
        anchorX="center"
        anchorY="middle"
      >
        {text}
        <meshBasicMaterial color={hovered ? '#00ffff' : '#ffffff'} />
      </Text>
    </group>
  );
}

function ScanLines() {
  return (
    <mesh position={[0, 0, 5]}>
      <planeGeometry args={[20, 15]} />
      <shaderMaterial
        transparent
        uniforms={{
          uTime: { value: 0 },
        }}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          void main() {
            float scanline = sin(vUv.y * 400.0) * 0.04;
            gl_FragColor = vec4(0.0, 0.0, 0.0, scanline);
          }
        `}
      />
    </mesh>
  );
}

export function CyberGridScene({ content }: CyberGridSceneProps) {
  return (
    <>
      <color attach="background" args={['#0a0015']} />

      <NeonSun />
      <NeonMountains />
      <NeonGrid />

      <NeonText text={content.title} position={[0, 1.5, 0]} size={0.8} color="#00ffff" />
      <NeonSubtitle text={content.subtitle} position={[0, 0.5, 0]} />
      <NeonCTA text={content.cta} position={[0, -0.5, 0]} />

      <ScanLines />
    </>
  );
}

export default CyberGridScene;
