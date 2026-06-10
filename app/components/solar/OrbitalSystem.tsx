"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars, Line } from "@react-three/drei";
import { useDispatch } from "react-redux";
import * as THREE from "three";
import { ORBITAL_PLANETS } from "../../lib/planets";
import { enterPlanet } from "../../store";
import { SunMesh, PlanetMesh } from "./PlanetMeshes";

function ellipsePoint(angle: number, radius: number, eccentricity: number) {
  const a = radius;
  const b = radius * (1 - eccentricity);
  return new THREE.Vector3(Math.cos(angle) * a, 0, Math.sin(angle) * b);
}

function OrbitPath({ radius, eccentricity }: { radius: number; eccentricity: number }) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      pts.push(ellipsePoint(a, radius, eccentricity ?? 0));
    }
    return pts;
  }, [radius, eccentricity]);

  return <Line points={points} color="#8ab4f8" transparent opacity={0.06} lineWidth={0.4} />;
}

function OrbitingPlanet({ body, phase }: { body: (typeof ORBITAL_PLANETS)[number]; phase: number }) {
  const planetRef = useRef<THREE.Group>(null);
  const dispatch = useDispatch();

  useFrame((state) => {
    if (!planetRef.current) return;
    const angle = state.clock.elapsedTime * (body.orbitSpeed ?? 0.2) + phase;
    const pos = ellipsePoint(angle, body.orbitRadius ?? 2, body.eccentricity ?? 0);
    planetRef.current.position.copy(pos);
  });

  return (
    <group rotation={[body.tilt ?? 0, 0, 0]}>
      <OrbitPath radius={body.orbitRadius ?? 2} eccentricity={body.eccentricity ?? 0} />
      <group ref={planetRef}>
        <PlanetMesh
          body={body}
          interactive
          onSelect={() => dispatch(enterPlanet(body.id))}
        />
      </group>
    </group>
  );
}

export function OrbitalSystem() {
  const dispatch = useDispatch();

  return (
    <group>
      <Stars radius={100} depth={80} count={6000} factor={4} saturation={0.1} fade speed={0.2} />
      <ambientLight intensity={0.06} color="#1e293b" />
      <directionalLight position={[-4, 2, -3]} intensity={0.15} color="#60a5fa" />
      <SunMesh interactive onSelect={() => dispatch(enterPlanet("sun"))} />
      <pointLight intensity={4} color="#ffaa55" distance={18} decay={2} />
      {ORBITAL_PLANETS.map((body, i) => (
        <OrbitingPlanet key={body.id} body={body} phase={i * 1.25} />
      ))}
    </group>
  );
}
