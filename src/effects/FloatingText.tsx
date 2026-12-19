/**
 * Floating Text — 3D typography that lives in the world
 *
 * Text that floats, morphs, and interacts with the environment.
 * Not placed on top — integrated into the 3D scene.
 */

import { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';

interface FloatingTextProps {
  text: string;
  position?: [number, number, number];
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
  size?: number;
  depth?: number;
  floatAmplitude?: number;
  floatSpeed?: number;
  rotationSpeed?: number;
  interactive?: boolean;
  glowColor?: string;
  revealDelay?: number;
  revealDuration?: number;
  font?: string;
}

export function FloatingText({
  text,
  position = [0, 0, 0],
  color = '#ffffff',
  emissive = '#4444ff',
  emissiveIntensity = 0.5,
  size = 1,
  depth = 0.2,
  floatAmplitude = 0.3,
  floatSpeed = 1,
  rotationSpeed = 0,
  interactive = true,
  glowColor = '#6666ff',
  revealDelay = 0,
  revealDuration = 1.5,
  font = '/fonts/inter-bold.json',
}: FloatingTextProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const { mouse } = useThree();
  const [hovered, setHovered] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const initialY = useRef(position[1]);
  const targetRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!groupRef.current) return;

    gsap.fromTo(
      groupRef.current.scale,
      { x: 0, y: 0, z: 0 },
      {
        x: 1,
        y: 1,
        z: 1,
        duration: revealDuration,
        delay: revealDelay,
        ease: 'elastic.out(1, 0.5)',
        onComplete: () => setRevealed(true),
      }
    );

    gsap.fromTo(
      groupRef.current.position,
      { y: position[1] - 2 },
      {
        y: position[1],
        duration: revealDuration,
        delay: revealDelay,
        ease: 'power3.out',
      }
    );
  }, [revealDelay, revealDuration, position]);

  useFrame((state) => {
    if (!groupRef.current || !revealed) return;

    const time = state.clock.elapsedTime;
    groupRef.current.position.y =
      initialY.current + Math.sin(time * floatSpeed) * floatAmplitude;

    if (rotationSpeed > 0) {
      groupRef.current.rotation.y += rotationSpeed * 0.01;
    }

    if (interactive) {
      targetRotation.current.x = mouse.y * 0.2;
      targetRotation.current.y = mouse.x * 0.3;

      groupRef.current.rotation.x +=
        (targetRotation.current.x - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y +=
        (targetRotation.current.y - groupRef.current.rotation.y) * 0.05;
    }

    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      if (hovered) {
        material.emissiveIntensity = THREE.MathUtils.lerp(
          material.emissiveIntensity,
          emissiveIntensity * 2,
          0.1
        );
      } else {
        material.emissiveIntensity = THREE.MathUtils.lerp(
          material.emissiveIntensity,
          emissiveIntensity,
          0.1
        );
      }
    }

    if (glowRef.current) {
      const scale = 1 + Math.sin(time * 2) * 0.02 + (hovered ? 0.05 : 0);
      glowRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Center>
        <Text3D
          ref={meshRef}
          font={font}
          size={size}
          height={depth}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
        >
          {text}
          <meshStandardMaterial
            color={color}
            emissive={emissive}
            emissiveIntensity={emissiveIntensity}
            metalness={0.8}
            roughness={0.2}
          />
        </Text3D>

        <Text3D
          ref={glowRef}
          font={font}
          size={size * 1.02}
          height={depth * 0.5}
          curveSegments={8}
        >
          {text}
          <meshBasicMaterial
            color={glowColor}
            transparent
            opacity={0.15}
            side={THREE.BackSide}
          />
        </Text3D>
      </Center>
    </group>
  );
}

interface TextRevealProps {
  text: string;
  position?: [number, number, number];
  color?: string;
  size?: number;
  staggerDelay?: number;
  revealType?: 'fade' | 'scale' | 'slide' | 'scramble';
}

export function TextReveal({
  text,
  position = [0, 0, 0],
  color = '#ffffff',
  size = 0.5,
  staggerDelay = 0.05,
  revealType = 'scale',
}: TextRevealProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lettersRef = useRef<THREE.Group[]>([]);

  const letters = text.split('');
  const spacing = size * 0.7;
  const totalWidth = letters.length * spacing;

  useEffect(() => {
    lettersRef.current.forEach((letter, i) => {
      if (!letter) return;

      const delay = i * staggerDelay;

      switch (revealType) {
        case 'scale':
          gsap.fromTo(
            letter.scale,
            { x: 0, y: 0, z: 0 },
            {
              x: 1,
              y: 1,
              z: 1,
              duration: 0.6,
              delay,
              ease: 'back.out(1.7)',
            }
          );
          break;
        case 'slide':
          gsap.fromTo(
            letter.position,
            { y: -2 },
            {
              y: 0,
              duration: 0.8,
              delay,
              ease: 'power3.out',
            }
          );
          gsap.fromTo(
            letter,
            { visible: false },
            { visible: true, delay }
          );
          break;
        case 'fade':
          const mesh = letter.children[0] as THREE.Mesh;
          if (mesh?.material) {
            const mat = mesh.material as THREE.MeshBasicMaterial;
            gsap.fromTo(
              mat,
              { opacity: 0 },
              {
                opacity: 1,
                duration: 0.5,
                delay,
              }
            );
          }
          break;
      }
    });
  }, [staggerDelay, revealType]);

  return (
    <group ref={groupRef} position={position}>
      {letters.map((letter, i) => (
        <group
          key={i}
          ref={(el) => {
            if (el) lettersRef.current[i] = el;
          }}
          position={[i * spacing - totalWidth / 2 + spacing / 2, 0, 0]}
        >
          <Text3D
            font="/fonts/inter-bold.json"
            size={size}
            height={0.1}
            curveSegments={8}
          >
            {letter}
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.3}
              metalness={0.5}
              roughness={0.3}
              transparent
            />
          </Text3D>
        </group>
      ))}
    </group>
  );
}

export default FloatingText;
