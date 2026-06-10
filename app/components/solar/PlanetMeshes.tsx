"use client";

import { useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { CelestialBody } from "../../lib/planets";

function JupiterBands({ size }: { size: number }) {
  const bands = [
    { y: size * 0.35, scale: [1.02, 0.08, 1.02] as [number, number, number], color: "#b45309", opacity: 0.35 },
    { y: size * 0.1, scale: [1.01, 0.06, 1.01] as [number, number, number], color: "#fcd34d", opacity: 0.25 },
    { y: -size * 0.2, scale: [1.02, 0.07, 1.02] as [number, number, number], color: "#92400e", opacity: 0.3 },
  ];

  return (
    <>
      {bands.map((band, i) => (
        <mesh key={i} position={[0, band.y, 0]} scale={band.scale}>
          <sphereGeometry args={[size, 32, 16, 0, Math.PI * 2, 1.1, 0.5]} />
          <meshBasicMaterial color={band.color} transparent opacity={band.opacity} depthWrite={false} />
        </mesh>
      ))}
    </>
  );
}

function SaturnRings({ size }: { size: number }) {
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ringRef.current) ringRef.current.rotation.z = state.clock.elapsedTime * 0.02;
  });

  return (
    <group ref={ringRef} rotation={[Math.PI / 2.15, 0.15, 0.08]}>
      <mesh>
        <ringGeometry args={[size * 1.55, size * 2.35, 128]} />
        <meshStandardMaterial color="#d4c4a8" transparent opacity={0.55} roughness={0.95} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh>
        <ringGeometry args={[size * 2.45, size * 2.65, 64]} />
        <meshStandardMaterial color="#a89880" transparent opacity={0.25} roughness={1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

export function SunMesh({ scale = 1, interactive = false, onSelect }: { scale?: number; interactive?: boolean; onSelect?: () => void }) {
  const coronaRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 1.2) * 0.08;
    if (coronaRef.current) coronaRef.current.scale.setScalar(pulse * 2.2 * scale);
    if (coreRef.current) coreRef.current.rotation.y = t * 0.12;
  });

  const handlers = interactive
    ? {
        onClick: (e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          onSelect?.();
        },
        onPointerOver: () => { document.body.dataset.planetHover = "sun"; },
        onPointerOut: () => { delete document.body.dataset.planetHover; },
      }
    : {};

  return (
    <group scale={scale} {...handlers}>
      <mesh ref={coronaRef}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color="#ff6b00" transparent opacity={0.07} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshBasicMaterial color="#ffaa44" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.14, 64, 64]} />
        <meshStandardMaterial color="#fff8e7" emissive="#ff9500" emissiveIntensity={3} roughness={0.15} metalness={0.2} />
      </mesh>
      <Sparkles count={interactive ? 40 : 20} scale={1.2} size={2} speed={0.3} color="#ffcc88" opacity={0.6} />
      {interactive && <pointLight intensity={5} color="#ffaa55" distance={20} decay={2} />}
      {interactive && (
        <mesh>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}

export function PlanetMesh({
  body,
  scale = 1,
  interactive = false,
  onSelect,
}: {
  body: CelestialBody;
  scale?: number;
  interactive?: boolean;
  onSelect?: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  const size = (body.size ?? 0.06) * scale;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) meshRef.current.rotation.y = t * 0.35;
    if (cloudRef.current) cloudRef.current.rotation.y = -t * 0.18;
  });

  const handlers = interactive
    ? {
        onClick: (e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          onSelect?.();
        },
        onPointerOver: () => { document.body.dataset.planetHover = body.id; },
        onPointerOut: () => { delete document.body.dataset.planetHover; },
      }
    : {};

  return (
    <group {...handlers}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 48, 48]} />
        <meshStandardMaterial
          color={body.color}
          emissive={body.emissive}
          emissiveIntensity={0.2}
          roughness={body.type === "gas" ? 0.7 : 0.9}
          metalness={0.05}
        />
      </mesh>
      {body.type === "earth" && (
        <mesh ref={cloudRef} scale={1.04}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.35} roughness={1} depthWrite={false} />
        </mesh>
      )}
      {body.type === "gas" && !body.rings && <JupiterBands size={size} />}
      {body.atmosphere && (
        <mesh scale={1.14}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshBasicMaterial color={body.atmosphere} transparent opacity={0.2} side={THREE.BackSide} depthWrite={false} />
        </mesh>
      )}
      {body.rings && <SaturnRings size={size} />}
      {interactive && (
        <mesh>
          <sphereGeometry args={[size * 4, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}
