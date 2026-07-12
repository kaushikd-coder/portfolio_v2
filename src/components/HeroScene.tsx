"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

function WarmBlob({
  color,
  position,
  scale,
  speed,
  active,
}: {
  color: string;
  position: [number, number, number];
  scale: number;
  speed: number;
  active: boolean;
}) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!active || !meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.12;
    meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.18;
  });

  return (
    <Float speed={speed} rotationIntensity={0.35} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 3]} />
        <MeshDistortMaterial
          color={color}
          distort={0.28}
          speed={1.2}
          roughness={0.55}
          metalness={0.15}
          wireframe
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function Scene({ active }: { active: boolean }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={0.7} color="#d97706" />
      <pointLight position={[-4, -2, 3]} intensity={0.45} color="#2f8f6f" />
      <WarmBlob color="#b45309" position={[0.3, 0.1, 0]} scale={2.4} speed={1.4} active={active} />
      <WarmBlob color="#2f8f6f" position={[-1.8, -0.6, -1]} scale={1.1} speed={1.8} active={active} />
    </>
  );
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function HeroScene() {
  const [renderScene] = useState(() => !prefersReducedMotion());
  const [active, setActive] = useState(
    () => typeof document !== "undefined" && document.visibilityState === "visible"
  );

  useEffect(() => {
    if (!renderScene) return;

    const updateVisibility = () => {
      setActive(document.visibilityState === "visible");
    };

    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, [renderScene]);

  if (!renderScene) return null;

  return (
    <div
      className="pointer-events-none absolute -right-16 top-8 h-[min(520px,70vw)] w-[min(520px,70vw)] opacity-70 md:-right-8 md:top-4 lg:right-0"
      aria-hidden
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        style={{ background: "transparent" }}
      >
        <Scene active={active} />
      </Canvas>
    </div>
  );
}
