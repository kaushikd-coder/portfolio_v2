"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

export function SolarFlares() {
  const groupRef = useRef<THREE.Group>(null);
  const flares = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        angle: (i / 6) * Math.PI * 2,
        length: 1.2 + Math.random() * 0.8,
        speed: 0.5 + Math.random() * 0.5,
      })),
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.z = t * 0.03;
    groupRef.current.children.forEach((child, i) => {
      child.scale.y = 1 + Math.sin(t * flares[i].speed) * 0.3;
    });
  });

  return (
    <group ref={groupRef}>
      {flares.map((flare, i) => (
        <mesh
          key={i}
          position={[Math.cos(flare.angle) * 0.5, Math.sin(flare.angle) * 0.5, 0]}
          rotation={[0, 0, flare.angle - Math.PI / 2]}
        >
          <planeGeometry args={[0.04, flare.length]} />
          <meshBasicMaterial
            color="#ffcc66"
            transparent
            opacity={0.25}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      <Sparkles count={80} scale={3} size={3} speed={0.4} color="#ffaa44" opacity={0.7} />
    </group>
  );
}
