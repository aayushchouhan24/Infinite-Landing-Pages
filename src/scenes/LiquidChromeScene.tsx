/**
 * Liquid Chrome Scene — A complete 3D experience
 *
 * Not a background. A world with depth, objects, and meaning.
 */

import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Environment, Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';

interface LiquidChromeSceneProps {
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

function ChromeBlob({ position, scale, speed }: { position: [number, number, number]; scale: number; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { mouse } = useThree();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed;

    meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.3;
    meshRef.current.rotation.y = t * 0.2;

    const mouseInfluence = 0.5;
    meshRef.current.position.x = position[0] + mouse.x * mouseInfluence;
    meshRef.current.position.y = position[1] + mouse.y * mouseInfluence * 0.5;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshTransmissionMaterial
          backside
          samples={16}
          resolution={512}
          transmission={0.95}
          roughness={0.1}
          thickness={0.5}
          ior={1.5}
          chromaticAberration={0.5}
          anisotropy={0.3}
          distortion={0.5}
          distortionScale={0.5}
          temporalDistortion={0.1}
          clearcoat={1}
          attenuationDistance={0.5}
          attenuationColor="#ffffff"
          color="#aaccff"
        />
      </mesh>
    </Float>
  );
}

function FloatingRing({ position, scale, color }: { position: [number, number, number]; scale: number; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.2;
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <torusGeometry args={[1, 0.1, 16, 100]} />
        <meshStandardMaterial
          color={color}
          metalness={1}
          roughness={0.1}
          envMapIntensity={2}
        />
      </mesh>
    </Float>
  );
}

function FloatingSphere({ position, scale, color }: { position: [number, number, number]; scale: number; color: string }) {
  return (
    <Float speed={2} rotationIntensity={0} floatIntensity={1.5}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={1}
          roughness={0}
          envMapIntensity={3}
        />
      </mesh>
    </Float>
  );
}

function Title3D({ text, position, size = 1 }: { text: string; position: [number, number, number]; size?: number }) {
  const textRef = useRef<THREE.Mesh>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (textRef.current && visible) {
      gsap.fromTo(
        textRef.current.position,
        { y: position[1] - 2 },
        { y: position[1], duration: 1.5, ease: 'power3.out' }
      );
      gsap.fromTo(
        textRef.current,
        { fillOpacity: 0 },
        { fillOpacity: 1, duration: 1, ease: 'power2.out' }
      );
    }
  }, [visible, position]);

  if (!visible) return null;

  return (
    <Text
      ref={textRef}
      position={position}
      fontSize={size}
      maxWidth={10}
      lineHeight={1}
      letterSpacing={-0.05}
      textAlign="center"
      font="/fonts/inter-bold.woff"
      anchorX="center"
      anchorY="middle"
    >
      {text}
      <meshStandardMaterial
        color="#ffffff"
        metalness={0.5}
        roughness={0.2}
        envMapIntensity={1}
      />
    </Text>
  );
}

function Subtitle3D({ text, position }: { text: string; position: [number, number, number] }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <Text
      position={position}
      fontSize={0.25}
      maxWidth={8}
      lineHeight={1.4}
      letterSpacing={0.02}
      textAlign="center"
      font="/fonts/inter-regular.woff"
      anchorX="center"
      anchorY="middle"
      fillOpacity={0.7}
    >
      {text}
      <meshBasicMaterial color="#cccccc" transparent opacity={0.8} />
    </Text>
  );
}

function CTAButton({ text, position }: { text: string; position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    const targetScale = hovered ? 1.1 : 1;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  if (!visible) return null;

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <RoundedBox args={[2.5, 0.7, 0.1]} radius={0.35} smoothness={4}>
        <meshStandardMaterial
          color={hovered ? '#6366f1' : '#4f46e5'}
          metalness={0.3}
          roughness={0.4}
        />
      </RoundedBox>
      <Text
        position={[0, 0, 0.06]}
        fontSize={0.2}
        font="/fonts/inter-semibold.woff"
        anchorX="center"
        anchorY="middle"
      >
        {text}
        <meshBasicMaterial color="#ffffff" />
      </Text>
    </group>
  );
}

function ParticleCloud({ count = 200, spread = 15 }: { count?: number; spread?: number }) {
  const points = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread - 5;
    }
    return positions;
  }, [count, spread]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#6366f1"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export function LiquidChromeScene({ content }: LiquidChromeSceneProps) {
  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#6366f1" />

      <color attach="background" args={['#050510']} />
      <fog attach="fog" args={['#050510', 8, 30]} />

      <ChromeBlob position={[-3, 1, -2]} scale={0.8} speed={0.5} />
      <ChromeBlob position={[3.5, -0.5, -3]} scale={0.6} speed={0.7} />

      <FloatingRing position={[-4, 2, -4]} scale={0.5} color="#6366f1" />
      <FloatingRing position={[4, -1, -5]} scale={0.3} color="#8b5cf6" />
      <FloatingRing position={[0, 3, -6]} scale={0.4} color="#a855f7" />

      <FloatingSphere position={[-2, -2, -4]} scale={0.3} color="#c084fc" />
      <FloatingSphere position={[2.5, 2, -5]} scale={0.2} color="#818cf8" />
      <FloatingSphere position={[5, 0, -7]} scale={0.4} color="#6366f1" />

      <ParticleCloud count={300} spread={20} />

      <Title3D text={content.title} position={[0, 0.5, 0]} size={0.8} />
      <Subtitle3D text={content.subtitle} position={[0, -0.3, 0]} />
      <CTAButton text={content.cta} position={[0, -1.2, 0]} />
    </>
  );
}

export default LiquidChromeScene;
