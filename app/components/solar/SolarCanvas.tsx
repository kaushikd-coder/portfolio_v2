"use client";

import { Suspense, useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useSelector } from "react-redux";
import * as THREE from "three";
import { RootState } from "../../store";
import { OrbitalSystem } from "./OrbitalSystem";
import { PlanetCloseUp } from "./PlanetCloseUp";
import { CameraRig } from "./CameraRig";

function OrbitSceneGroup() {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.01 + mouse.current.x * 0.08;
    groupRef.current.position.x = 2.5 + mouse.current.x * 0.25;
    groupRef.current.position.y = mouse.current.y * 0.12;
  });

  return (
    <group ref={groupRef} position={[2.5, 0, 0]} rotation={[0.25, -0.35, 0]}>
      <OrbitalSystem />
    </group>
  );
}

function SceneContent() {
  const { viewMode, activePlanet } = useSelector((s: RootState) => s.portfolio);

  if (viewMode === "planet" && activePlanet) {
    return <PlanetCloseUp planetId={activePlanet} />;
  }

  return (
    <>
      <fog attach="fog" args={["#000008", 12, 36]} />
      <OrbitSceneGroup />
    </>
  );
}

export function SolarCanvas() {
  const [mounted, setMounted] = useState(false);
  const { viewMode } = useSelector((s: RootState) => s.portfolio);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="nebula-bg fixed inset-0 z-0" />;

  return (
    <div className="fixed inset-0 z-0">
      <div className="nebula-bg absolute inset-0" />
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          viewMode === "planet" ? "opacity-30" : "opacity-100"
        } bg-[radial-gradient(ellipse_at_72%_48%,_transparent_0%,_#000008_58%)]`}
      />
      <Canvas
        camera={{ position: [-0.8, 1.2, 9.5], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <CameraRig />
          <SceneContent />
          <EffectComposer>
            <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={viewMode === "planet" ? 1.2 : 0.8} />
            <Vignette offset={0.3} darkness={0.6} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
