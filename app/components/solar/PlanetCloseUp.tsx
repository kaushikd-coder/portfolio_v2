"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import type { PlanetId } from "../../lib/planets";
import { getBodyById } from "../../lib/planets";
import { SunMesh, PlanetMesh } from "./PlanetMeshes";
import { PlanetWeather } from "./weather/PlanetWeather";

export function PlanetCloseUp({ planetId }: { planetId: PlanetId }) {
  const groupRef = useRef<THREE.Group>(null);
  const body = getBodyById(planetId);
  if (!body) return null;

  const planetScale = planetId === "sun" ? 2.8 : planetId === "jupiter" ? 2.2 : planetId === "saturn" ? 2 : 2.4;

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group>
      <fog attach="fog" args={[body.env.fogColor, body.env.fogNear, body.env.fogFar]} />
      <Stars radius={60} depth={40} count={2000} factor={2} saturation={0} fade speed={0.1} />
      <ambientLight intensity={body.env.ambientIntensity} color={body.env.ambient} />
      <directionalLight
        position={[3, 4, 2]}
        intensity={body.env.directionalIntensity}
        color={body.env.directional}
      />
      {planetId === "sun" && (
        <pointLight intensity={6} color="#ff9500" distance={30} decay={1.5} />
      )}

      <group ref={groupRef}>
        {planetId === "sun" ? (
          <SunMesh scale={planetScale} />
        ) : (
          <PlanetMesh body={body} scale={planetScale / (body.size ?? 0.06)} />
        )}
        <PlanetWeather planetId={planetId} />
      </group>
    </group>
  );
}
