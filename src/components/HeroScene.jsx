import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Line } from "@react-three/drei";
import * as THREE from "three";

const SHEET_Y = [0, 0.4, 0.8];
const POINTS = [
  [0, 2.0, 0],
  [-0.9, 2.7, 0.2],
  [0.9, 3.0, -0.2],
  [1.7, 2.5, 0.3],
  [-1.6, 2.5, -0.3],
];
const EDGES = [[0, 1], [0, 2], [1, 2], [2, 3], [1, 4]];

function Model({ reduced }) {
  const group = useRef();
  const sheets = useRef([]);
  const cloud = useRef();
  const pulse = useRef(0);

  useFrame((state, delta) => {
    if (reduced || !group.current) return;
    const t = state.clock.elapsedTime;

    const targetY = Math.sin(t * 0.3) * 0.35 + state.pointer.x * 0.5;
    const targetX = -state.pointer.y * 0.2;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 3, delta);

    pulse.current = THREE.MathUtils.damp(pulse.current, 0, 2.2, delta);
    sheets.current.forEach((m, i) => {
      if (m) m.position.y = SHEET_Y[i] * (1 + pulse.current * 1.1);
    });
    if (cloud.current) cloud.current.scale.setScalar(1 + pulse.current * 0.3);
  });

  return (
    <group
      ref={group}
      position={[0, -1.5, 0]}
      rotation={[0, -0.5, 0]}
      onPointerDown={() => { if (!reduced) pulse.current = 1; }}
    >
      {SHEET_Y.map((y, i) => (
        <mesh key={y} position={[0, y, 0]} ref={(m) => (sheets.current[i] = m)}>
          <boxGeometry args={[2.8, 0.05, 3.4]} />
          <meshStandardMaterial color="#f3efe8" transparent opacity={0.55 + i * 0.15} roughness={0.6} />
        </mesh>
      ))}

      <group ref={cloud}>
        {EDGES.map(([a, b]) => (
          <Line key={`${a}-${b}`} points={[POINTS[a], POINTS[b]]} color="#e0a030" lineWidth={1.5} />
        ))}
        {POINTS.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.1 + (i % 3) * 0.03, 24, 24]} />
            <meshStandardMaterial color="#e0a030" emissive="#e0a030" emissiveIntensity={0.35} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function HeroScene() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.matchMedia("(max-width: 800px)").matches;

  return (
    <div
      role="img"
      aria-label="3D stack of document sheets resolving into connected points"
      data-cursor
      style={{ width: "100%", height: "100%" }}
    >
      <Canvas
        camera={{ position: [0, 1.5, 9], fov: 32 }}
        dpr={mobile ? [1, 1.5] : [1, 2]}
        frameloop={reduced ? "demand" : "always"}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 5, 4]} intensity={2.2} />
        <Model reduced={reduced} />
        {!mobile && (
          <ContactShadows position={[0, -1.55, 0]} opacity={0.5} scale={9} blur={2.5} far={4} />
        )}
      </Canvas>
    </div>
  );
}