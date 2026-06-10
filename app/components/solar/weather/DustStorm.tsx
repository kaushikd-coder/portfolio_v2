"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function DustStorm({ count = 1200 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const velocities = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      arr.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.02
        )
      );
    }
    return arr;
  }, [count]);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      let x = pos.getX(i) + velocities[i].x + Math.sin(t * 0.3 + i) * 0.002;
      let y = pos.getY(i) + velocities[i].y;
      let z = pos.getZ(i) + velocities[i].z + Math.cos(t * 0.25 + i) * 0.002;
      if (x > 8) x = -8;
      if (x < -8) x = 8;
      if (z > 8) z = -8;
      if (z < -8) z = 8;
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
    ref.current.rotation.y = t * 0.02;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.04}
        color="#c1440e"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
