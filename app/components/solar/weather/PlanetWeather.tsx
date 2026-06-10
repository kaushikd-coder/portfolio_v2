"use client";

import { useMemo } from "react";
import type { PlanetId } from "../../../lib/planets";
import { getBodyById } from "../../../lib/planets";
import { RainSystem } from "./RainSystem";
import { DustStorm } from "./DustStorm";
import { SolarFlares } from "./SolarFlares";
import { GasStorm } from "./GasStorm";
import { SaturnHaze } from "./SaturnHaze";

export function PlanetWeather({ planetId }: { planetId: PlanetId }) {
  const body = getBodyById(planetId);
  const trees = useMemo(
    () =>
      Array.from({ length: 14 }, () => ({
        x: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 10,
        sx: 0.3 + Math.random() * 0.4,
        sy: 0.8 + Math.random() * 0.6,
        sz: 0.3 + Math.random() * 0.4,
      })),
    []
  );

  if (!body?.env.weather) return null;

  switch (body.env.weather) {
    case "rain":
      return (
        <group>
          <RainSystem />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]}>
            <circleGeometry args={[8, 64]} />
            <meshStandardMaterial color="#14532d" roughness={0.95} metalness={0} />
          </mesh>
          {trees.map((tree, i) => (
            <mesh
              key={i}
              position={[tree.x, -1.5, tree.z]}
              scale={[tree.sx, tree.sy, tree.sz]}
            >
              <coneGeometry args={[0.3, 1, 5]} />
              <meshStandardMaterial color="#166534" roughness={0.9} />
            </mesh>
          ))}
        </group>
      );
    case "dust":
      return (
        <group>
          <DustStorm />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]}>
            <circleGeometry args={[9, 48]} />
            <meshStandardMaterial color="#5c2e1a" roughness={1} />
          </mesh>
        </group>
      );
    case "solar":
      return <SolarFlares />;
    case "storm":
      return <GasStorm />;
    case "haze":
      return <SaturnHaze />;
    default:
      return null;
  }
}
