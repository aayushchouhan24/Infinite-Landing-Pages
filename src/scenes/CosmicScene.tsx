/**
 * Cosmic Scene — Space with depth and wonder
 *
 * Stars, nebulae, floating content in the void.
 */

import { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Text, Stars, Trail } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';

interface CosmicSceneProps {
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

function GlowingStar({ position, color, size }: { position: [number, number, number]; color: string; size: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const scale = 1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.2;
    meshRef.current.scale.setScalar(scale * size);
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function Nebula({ position, color, scale }: { position: [number, number, number]; color: string; scale: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.05;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <planeGeometry args={[10, 10]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function OrbitingObject({ radius, speed, offset, children }: { radius: number; speed: number; offset: number; children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    groupRef.current.position.x = Math.cos(t) * radius;
    groupRef.current.position.z = Math.sin(t) * radius;
    groupRef.current.position.y = Math.sin(t * 2) * 0.5;
  });

  return <group ref={groupRef}>{children}</group>;
}

function Planet({ size, color, rings }: { size: number; color: string; rings?: boolean }) {
  const planetRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!planetRef.current) return;
    planetRef.current.rotation.y = state.clock.elapsedTime * 0.1;
  });

  return (
    <group>
      <mesh ref={planetRef}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.2}
          roughness={0.8}
        />
      </mesh>
      {rings && (
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <ringGeometry args={[size * 1.3, size * 1.8, 64]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}

function Comet() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * 0.5;
    const x = 15 - (t % 30);
    const y = 5 - (t % 30) * 0.3;
    groupRef.current.position.set(x, y, -10);
  });

  return (
    <group ref={groupRef}>
      <Trail
        width={0.5}
        length={8}
        color="#ffffff"
        attenuation={(t) => t * t}
      >
        <mesh>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </Trail>
    </group>
  );
}

function CosmicTitle({ text, position }: { text: string; position: [number, number, number] }) {
  const textRef = useRef<THREE.Mesh>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (textRef.current && visible) {
      gsap.fromTo(
        textRef.current.scale,
        { x: 0, y: 0, z: 0 },
        { x: 1, y: 1, z: 1, duration: 1.2, ease: 'elastic.out(1, 0.5)' }
      );
    }
  }, [visible]);

  const { mouse } = useThree();

  useFrame(() => {
    if (!textRef.current) return;
    textRef.current.rotation.y = mouse.x * 0.1;
    textRef.current.rotation.x = -mouse.y * 0.05;
  });

  if (!visible) return null;

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
      <Text
        ref={textRef}
        position={position}
        fontSize={0.9}
        maxWidth={12}
        lineHeight={1}
        letterSpacing={-0.02}
        textAlign="center"
        font="/fonts/inter-bold.woff"
        anchorX="center"
        anchorY="middle"
      >
        {text}
        <meshStandardMaterial
          color="#ffffff"
          emissive="#6366f1"
          emissiveIntensity={0.3}
          metalness={0.5}
          roughness={0.3}
        />
      </Text>
    </Float>
  );
}

function CosmicSubtitle({ text, position }: { text: string; position: [number, number, number] }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 700);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <Text
      position={position}
      fontSize={0.22}
      maxWidth={8}
      lineHeight={1.4}
      textAlign="center"
      font="/fonts/inter-regular.woff"
      anchorX="center"
      anchorY="middle"
    >
      {text}
      <meshBasicMaterial color="#aaaacc" transparent opacity={0.9} />
    </Text>
  );
}

function CosmicCTA({ text, position }: { text: string; position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1100);
    return () => clearTimeout(timer);
  }, []);

  useFrame((state) => {
    if (!glowRef.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1;
    glowRef.current.scale.setScalar(pulse * (hovered ? 1.3 : 1));
  });

  if (!visible) return null;

  return (
    <Float speed={2} floatIntensity={0.2}>
      <group
        ref={groupRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <mesh ref={glowRef}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshBasicMaterial
            color="#6366f1"
            transparent
            opacity={0.2}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial
            color="#4f46e5"
            emissive="#6366f1"
            emissiveIntensity={hovered ? 0.8 : 0.4}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <Text
          position={[0, 0, 0.55]}
          fontSize={0.15}
          font="/fonts/inter-semibold.woff"
          anchorX="center"
          anchorY="middle"
        >
          {text}
          <meshBasicMaterial color="#ffffff" />
        </Text>
      </group>
    </Float>
  );
}

export function CosmicScene({ content }: CosmicSceneProps) {
  return (
    <>
      <color attach="background" args={['#020208']} />
      <fog attach="fog" args={['#020208', 15, 50]} />

      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#6366f1" distance={20} />
      <pointLight position={[10, 5, -10]} intensity={1} color="#a855f7" distance={30} />

      <Stars radius={50} depth={50} count={3000} factor={3} saturation={0.5} fade speed={0.5} />

      <Nebula position={[-5, 0, -15]} color="#6366f1" scale={3} />
      <Nebula position={[8, 3, -20]} color="#a855f7" scale={2} />
      <Nebula position={[0, -5, -18]} color="#ec4899" scale={2.5} />

      <OrbitingObject radius={6} speed={0.15} offset={0}>
        <Planet size={0.4} color="#a855f7" />
      </OrbitingObject>

      <OrbitingObject radius={9} speed={0.1} offset={Math.PI}>
        <Planet size={0.6} color="#6366f1" rings />
      </OrbitingObject>

      <OrbitingObject radius={4} speed={0.25} offset={Math.PI / 2}>
        <GlowingStar position={[0, 0, 0]} color="#ffffff" size={0.5} />
      </OrbitingObject>

      <Comet />

      {[...Array(20)].map((_, i) => (
        <GlowingStar
          key={i}
          position={[
            (Math.sin(i * 1.234) * 0.5) * 20,
            (Math.cos(i * 2.345) * 0.5) * 10,
            -5 - (Math.sin(i * 3.456) * 0.5 + 0.5) * 15,
          ]}
          color={['#ffffff', '#6366f1', '#a855f7', '#ec4899'][i % 4]!}
          size={0.3 + (Math.sin(i) * 0.5 + 0.5) * 0.7}
        />
      ))}

      <CosmicTitle text={content.title} position={[0, 0.8, 0]} />
      <CosmicSubtitle text={content.subtitle} position={[0, -0.1, 0]} />
      <CosmicCTA text={content.cta} position={[0, -1.3, 0]} />
    </>
  );
}

export default CosmicScene;
