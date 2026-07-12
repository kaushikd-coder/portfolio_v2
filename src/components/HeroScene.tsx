"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, PerspectiveCamera, RoundedBox } from "@react-three/drei";
import { motionValue, useMotionValueEvent, type MotionValue } from "motion/react";
import type { Group, Mesh } from "three";
import * as THREE from "three";
import AmbientBackdrop from "@/components/AmbientBackdrop";

type NodeTone = "cream" | "warm" | "teal" | "accent";
type Vec3 = [number, number, number];

type SystemNode = {
  id: string;
  position: Vec3;
  size: Vec3;
  tone: NodeTone;
  floatOffset?: number;
  revealAt: number;
};

type CameraKeyframe = {
  at: number;
  position: Vec3;
  lookAt: Vec3;
};

const TONES: Record<NodeTone, string> = {
  cream: "#fffdf8",
  warm: "#f0dcc8",
  teal: "#dceee6",
  accent: "#d97706",
};

const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { at: 0, position: [4.8, 3.6, 6.8], lookAt: [2.2, 0.35, 0.35] },
  { at: 0.28, position: [3.5, 2.95, 5.5], lookAt: [0.55, 0.38, 0.55] },
  { at: 0.52, position: [5.2, 3.15, 4.9], lookAt: [2.35, 0.3, 0.4] },
  { at: 0.74, position: [6.1, 3.55, 5.8], lookAt: [4.65, 0.3, 0.35] },
  { at: 1, position: [5.4, 4.1, 7.6], lookAt: [2.8, 0.25, 0.35] },
];

const NODES: SystemNode[] = [
  {
    id: "client",
    position: [-1.2, 0.22, 0.2],
    size: [1.35, 0.14, 0.75],
    tone: "cream",
    floatOffset: 0,
    revealAt: 0.04,
  },
  {
    id: "api",
    position: [0.55, 0.38, 0.55],
    size: [1.05, 0.28, 0.95],
    tone: "warm",
    floatOffset: 0.4,
    revealAt: 0.18,
  },
  {
    id: "service-a",
    position: [2.15, 0.32, -0.15],
    size: [0.95, 0.22, 0.82],
    tone: "cream",
    floatOffset: 0.8,
    revealAt: 0.34,
  },
  {
    id: "service-b",
    position: [2.55, 0.26, 0.95],
    size: [0.82, 0.18, 0.72],
    tone: "teal",
    floatOffset: 1.2,
    revealAt: 0.4,
  },
  {
    id: "cache",
    position: [3.55, 0.2, 0.45],
    size: [0.72, 0.14, 0.62],
    tone: "cream",
    floatOffset: 1.6,
    revealAt: 0.52,
  },
  {
    id: "data",
    position: [4.65, 0.3, 0.35],
    size: [0.88, 0.24, 0.78],
    tone: "teal",
    floatOffset: 2,
    revealAt: 0.64,
  },
];

type Connection = {
  id: string;
  points: Vec3[];
  revealAt: number;
};

const CONNECTIONS: Connection[] = [
  {
    id: "client-api",
    revealAt: 0.1,
    points: [
      [-0.45, 0.34, 0.32],
      [0.05, 0.42, 0.48],
      [0.55, 0.46, 0.55],
    ],
  },
  {
    id: "api-services",
    revealAt: 0.24,
    points: [
      [1.05, 0.48, 0.62],
      [1.55, 0.44, 0.35],
      [2.15, 0.4, -0.05],
    ],
  },
  {
    id: "api-service-b",
    revealAt: 0.32,
    points: [
      [1.0, 0.46, 0.68],
      [1.75, 0.38, 0.88],
      [2.55, 0.32, 0.95],
    ],
  },
  {
    id: "services-cache",
    revealAt: 0.44,
    points: [
      [2.95, 0.34, 0.55],
      [3.25, 0.3, 0.5],
      [3.55, 0.28, 0.45],
    ],
  },
  {
    id: "cache-data",
    revealAt: 0.56,
    points: [
      [3.95, 0.3, 0.42],
      [4.3, 0.32, 0.38],
      [4.65, 0.34, 0.35],
    ],
  },
];

const ARC_LINES: Vec3[][] = [
  [
    [1.5, 0.55, -1.2],
    [2.8, 0.72, -0.4],
    [4.2, 0.58, 0.2],
    [5.4, 0.42, 1.1],
  ],
  [
    [-0.5, 0.48, 1.4],
    [0.8, 0.62, 1.8],
    [2.4, 0.52, 1.6],
  ],
];

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function sampleCameraPath(progress: number) {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  let start = CAMERA_KEYFRAMES[0];
  let end = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];

  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    if (p >= CAMERA_KEYFRAMES[i].at && p <= CAMERA_KEYFRAMES[i + 1].at) {
      start = CAMERA_KEYFRAMES[i];
      end = CAMERA_KEYFRAMES[i + 1];
      break;
    }
  }

  const span = end.at - start.at || 1;
  const t = smoothstep(0, 1, (p - start.at) / span);

  return {
    position: [
      THREE.MathUtils.lerp(start.position[0], end.position[0], t),
      THREE.MathUtils.lerp(start.position[1], end.position[1], t),
      THREE.MathUtils.lerp(start.position[2], end.position[2], t),
    ] as Vec3,
    lookAt: [
      THREE.MathUtils.lerp(start.lookAt[0], end.lookAt[0], t),
      THREE.MathUtils.lerp(start.lookAt[1], end.lookAt[1], t),
      THREE.MathUtils.lerp(start.lookAt[2], end.lookAt[2], t),
    ] as Vec3,
  };
}

function ScrollCameraRig({
  scrollProgress,
}: {
  scrollProgress?: MotionValue<number>;
}) {
  const { camera } = useThree();
  const lookAtTarget = useRef(new THREE.Vector3(2.2, 0.35, 0.35));
  const desiredPosition = useRef(new THREE.Vector3(4.8, 3.6, 6.8));
  const desiredLookAt = useRef(new THREE.Vector3(2.2, 0.35, 0.35));

  useFrame((_, delta) => {
    const progress = scrollProgress?.get() ?? 0;
    const { position, lookAt } = sampleCameraPath(progress);

    desiredPosition.current.set(...position);
    desiredLookAt.current.set(...lookAt);

    const damp = 1 - Math.exp(-5 * delta);
    camera.position.lerp(desiredPosition.current, damp);
    lookAtTarget.current.lerp(desiredLookAt.current, damp);
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}

function FloatingNode({
  node,
  scrollProgress,
}: {
  node: SystemNode;
  scrollProgress?: MotionValue<number>;
}) {
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const offset = node.floatOffset ?? 0;

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const progress = scrollProgress?.get() ?? 0;
    const reveal = smoothstep(node.revealAt, node.revealAt + 0.14, progress);
    const focus = smoothstep(node.revealAt + 0.04, node.revealAt + 0.2, progress)
      * (1 - smoothstep(node.revealAt + 0.22, node.revealAt + 0.38, progress));

    meshRef.current.position.y =
      node.position[1] + Math.sin(t * 0.55 + offset) * 0.03 + focus * 0.06;
    meshRef.current.scale.setScalar(0.88 + reveal * 0.12 + focus * 0.05);

    if (materialRef.current) {
      materialRef.current.emissive.set("#d97706");
      materialRef.current.emissiveIntensity = focus * 0.12;
    }
  });

  const [w, h, d] = node.size;
  const color = TONES[node.tone];

  return (
    <group position={[node.position[0], 0, node.position[2]]}>
      <RoundedBox
        ref={meshRef}
        args={[w, h, d]}
        radius={0.06}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={materialRef}
          color={color}
          roughness={0.76}
          metalness={0.05}
        />
      </RoundedBox>
      {node.id === "api" && (
        <mesh position={[0, h / 2 + 0.03, 0]}>
          <boxGeometry args={[w * 0.72, 0.04, d * 0.72]} />
          <meshStandardMaterial
            color={TONES.accent}
            roughness={0.45}
            metalness={0.12}
            emissive="#d97706"
            emissiveIntensity={0.08}
          />
        </mesh>
      )}
      {node.id === "client" && (
        <>
          <mesh position={[-w * 0.28, h / 2 + 0.025, 0]}>
            <boxGeometry args={[w * 0.18, 0.03, 0.03]} />
            <meshStandardMaterial color={TONES.accent} roughness={0.5} />
          </mesh>
          <mesh position={[-w * 0.08, h / 2 + 0.025, 0]}>
            <boxGeometry args={[w * 0.18, 0.03, 0.03]} />
            <meshStandardMaterial color="#e8d5c4" roughness={0.5} />
          </mesh>
          <mesh position={[w * 0.12, h / 2 + 0.025, 0]}>
            <boxGeometry args={[w * 0.18, 0.03, 0.03]} />
            <meshStandardMaterial color="#e8d5c4" roughness={0.5} />
          </mesh>
        </>
      )}
    </group>
  );
}

function FlowPath({
  points,
  revealAt,
  scrollProgress,
}: {
  points: Vec3[];
  revealAt: number;
  scrollProgress?: MotionValue<number>;
}) {
  const [opacity, setOpacity] = useState(0.08);
  const fallbackProgress = useMemo(() => motionValue(1), []);

  useMotionValueEvent(scrollProgress ?? fallbackProgress, "change", (progress) => {
    const reveal = smoothstep(revealAt, revealAt + 0.14, progress);
    setOpacity(0.08 + reveal * 0.74);
  });

  return (
    <Line
      points={points}
      color="#d97706"
      lineWidth={1.8}
      transparent
      opacity={opacity}
    />
  );
}

function FlowPacket({
  points,
  speed,
  offset,
  revealAt,
  scrollProgress,
}: {
  points: Vec3[];
  speed: number;
  offset: number;
  revealAt: number;
  scrollProgress?: MotionValue<number>;
}) {
  const ref = useRef<Mesh>(null);
  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(...p)),
    );
    c.curveType = "chordal";
    return c;
  }, [points]);

  useFrame((state) => {
    if (!ref.current) return;
    const progress = scrollProgress?.get() ?? 0;
    const reveal = smoothstep(revealAt, revealAt + 0.12, progress);
    const t = (state.clock.elapsedTime * speed + offset + progress * 0.35) % 1;
    const pos = curve.getPointAt(t);
    ref.current.position.copy(pos);
    ref.current.scale.setScalar(reveal);
  });

  return (
    <mesh ref={ref} scale={0}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshStandardMaterial
        color="#f59e0b"
        emissive="#d97706"
        emissiveIntensity={0.35}
        roughness={0.35}
      />
    </mesh>
  );
}

function SystemArchitecture({
  scrollProgress,
}: {
  scrollProgress?: MotionValue<number>;
}) {
  const worldRef = useRef<Group>(null);
  const platformRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!worldRef.current) return;
    const t = state.clock.elapsedTime;
    const progress = scrollProgress?.get() ?? 0;
    worldRef.current.position.y = Math.sin(t * 0.25) * 0.04 - progress * 0.18;
    worldRef.current.rotation.y = THREE.MathUtils.lerp(
      worldRef.current.rotation.y,
      progress * 0.14,
      0.04,
    );

    if (platformRef.current?.material) {
      const material = platformRef.current.material as THREE.MeshStandardMaterial;
      material.opacity = 1 - progress * 0.15;
      material.transparent = progress > 0.02;
    }
  });

  return (
    <group ref={worldRef} position={[1.8, 0, 0]}>
      <mesh
        ref={platformRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[1.8, -0.02, 0.35]}
        receiveShadow
      >
        <planeGeometry args={[9.5, 5.5]} />
        <meshStandardMaterial color="#f3ede4" roughness={0.94} metalness={0.02} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.8, -0.015, 0.35]}>
        <ringGeometry args={[3.8, 4.05, 64]} />
        <meshBasicMaterial color="#ebe5da" transparent opacity={0.35} />
      </mesh>

      {NODES.map((node) => (
        <FloatingNode key={node.id} node={node} scrollProgress={scrollProgress} />
      ))}

      {CONNECTIONS.map((conn) => (
        <FlowPath
          key={conn.id}
          points={conn.points}
          revealAt={conn.revealAt}
          scrollProgress={scrollProgress}
        />
      ))}

      {ARC_LINES.map((points, i) => (
        <Line
          key={`arc-${i}`}
          points={points}
          color="#d97706"
          lineWidth={1}
          transparent
          opacity={0.28}
        />
      ))}

      {CONNECTIONS.map((conn, i) => (
        <FlowPacket
          key={`packet-${conn.id}`}
          points={conn.points}
          speed={0.14 + i * 0.02}
          offset={i * 0.22}
          revealAt={conn.revealAt}
          scrollProgress={scrollProgress}
        />
      ))}

      <mesh position={[5.6, 0.12, -0.8]}>
        <boxGeometry args={[0.35, 0.08, 0.35]} />
        <meshStandardMaterial color="#fffdf8" roughness={0.82} />
      </mesh>
      <mesh position={[-2.1, 0.1, 1.1]}>
        <boxGeometry args={[0.28, 0.06, 0.28]} />
        <meshStandardMaterial color="#fffdf8" roughness={0.82} />
      </mesh>
    </group>
  );
}

function SceneContent({
  scrollProgress,
}: {
  scrollProgress?: MotionValue<number>;
}) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[4.8, 3.6, 6.8]} fov={34} near={0.1} far={80} />
      <ScrollCameraRig scrollProgress={scrollProgress} />
      <ambientLight intensity={0.78} color="#fffdf8" />
      <directionalLight position={[5, 8, 4]} intensity={0.9} color="#fff8ef" castShadow />
      <directionalLight position={[-3, 5, -2]} intensity={0.22} color="#dceee6" />
      <pointLight position={[3, 2, 2]} intensity={0.18} color="#f59e0b" distance={12} />
      <fog attach="fog" args={["#faf7f0", 10, 22]} />
      <SystemArchitecture scrollProgress={scrollProgress} />
    </>
  );
}

function shouldUseFallback() {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(pointer: coarse)").matches
  );
}

function subscribeSceneMode(onStoreChange: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer: coarse)");
  const handler = () => onStoreChange();
  reduced.addEventListener("change", handler);
  coarse.addEventListener("change", handler);
  return () => {
    reduced.removeEventListener("change", handler);
    coarse.removeEventListener("change", handler);
  };
}

function getSceneModeSnapshot() {
  return shouldUseFallback() ? "fallback" : "3d";
}

function getSceneModeServerSnapshot() {
  return "fallback";
}

type HeroSceneProps = {
  scrollProgress?: MotionValue<number>;
};

export default function HeroScene({ scrollProgress }: HeroSceneProps) {
  const mode = useSyncExternalStore(
    subscribeSceneMode,
    getSceneModeSnapshot,
    getSceneModeServerSnapshot,
  );

  if (mode !== "3d") {
    return <AmbientBackdrop />;
  }

  return (
    <div className="hero-scene-wrap" aria-hidden>
      <Canvas
        className="hero-scene-canvas"
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        shadows
        style={{ position: "absolute", inset: 0 }}
      >
        <SceneContent scrollProgress={scrollProgress} />
      </Canvas>
      <div className="hero-scene-vignette" />
    </div>
  );
}
