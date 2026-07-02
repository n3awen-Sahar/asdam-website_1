"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

interface TowerSpec {
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  color: string;
}

const TOWERS: TowerSpec[] = [
  { x: -2.6, z: -0.4, width: 0.75, depth: 0.75, height: 3.4, color: "#8fb7c4" },
  { x: -1.5, z: 0.3, width: 0.85, depth: 0.85, height: 5.2, color: "#3e7c93" },
  { x: -0.3, z: -0.2, width: 0.9, depth: 0.9, height: 6.6, color: "#5b9bb0" },
  { x: 1.0, z: 0.35, width: 0.8, depth: 0.8, height: 4.6, color: "#2f6178" },
  { x: 2.2, z: -0.1, width: 0.7, depth: 0.7, height: 3.0, color: "#a9c9d2" },
];

function Tower({ spec, index }: { spec: TowerSpec; index: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y =
      spec.height / 2 + Math.sin(t * 0.6 + index) * 0.04;
  });

  return (
    <mesh
      ref={ref}
      position={[spec.x, spec.height / 2, spec.z]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[spec.width, spec.height, spec.depth]} />
      <meshPhysicalMaterial
        color={spec.color}
        transmission={0.92}
        thickness={1.4}
        roughness={0.06}
        metalness={0}
        ior={1.45}
        reflectivity={0.6}
        clearcoat={1}
        clearcoatRoughness={0.1}
        attenuationColor={spec.color}
        attenuationDistance={2}
      />
    </mesh>
  );
}

function FloorGrid() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <circleGeometry args={[7, 64]} />
      <meshStandardMaterial color="#0e2430" roughness={0.9} metalness={0.1} />
    </mesh>
  );
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!group.current) return;

    pointer.current.x += (state.pointer.x - pointer.current.x) * 0.03;
    pointer.current.y += (state.pointer.y - pointer.current.y) * 0.03;

    group.current.rotation.y =
      Math.sin(t * 0.08) * 0.12 + pointer.current.x * 0.25;
    group.current.rotation.x = pointer.current.y * -0.06;
  });

  const towers = useMemo(() => TOWERS, []);
  const scale = Math.min(1, viewport.width / 8);

  return (
    <group ref={group} scale={scale}>
      <FloorGrid />
      {towers.map((spec, i) => (
        <Tower key={i} spec={spec} index={i} />
      ))}
    </group>
  );
}

export default function GlassTowers() {
  return (
    <>
      <color attach="background" args={["#0e2430"]} />
      <fog attach="fog" args={["#0e2430", 8, 18]} />
      <ambientLight intensity={0.55} color="#bcd6de" />
      <directionalLight
        position={[4, 6, 3]}
        intensity={1.8}
        color="#ffffff"
        castShadow
      />
      <pointLight position={[-5, 3, -2]} intensity={12} color="#3e7c93" />
      <pointLight position={[3, 4, -4]} intensity={10} color="#aec0c6" />
      <Stars
        radius={30}
        depth={20}
        count={900}
        factor={2}
        saturation={0}
        fade
        speed={0.4}
      />
      <Scene />
    </>
  );
}
