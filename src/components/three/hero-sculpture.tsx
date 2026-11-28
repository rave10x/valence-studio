"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import type * as THREE from "three";

function KineticSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.14 + state.pointer.y * 0.25;
      groupRef.current.rotation.z = state.pointer.x * -0.18;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.3;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * 0.25;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef}>
        <mesh castShadow receiveShadow>
          <torusKnotGeometry args={[1.05, 0.32, 160, 28, 2, 3]} />
          <meshStandardMaterial
            color="#1c1f1c"
            metalness={0.9}
            roughness={0.18}
            envMapIntensity={1.4}
          />
        </mesh>

        <mesh scale={1.01}>
          <torusKnotGeometry args={[1.05, 0.32, 96, 16, 2, 3]} />
          <meshBasicMaterial color="#C5F36B" wireframe transparent opacity={0.16} />
        </mesh>

        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.85, 0.014, 16, 120]} />
          <meshBasicMaterial color="#C5F36B" transparent opacity={0.65} />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 4, 0.5, 0]}>
          <torusGeometry args={[2.15, 0.01, 16, 120]} />
          <meshBasicMaterial color="#F5F5EF" transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

export function HeroSculpture() {
  return (
    <div className="size-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[5, 6, 4]} intensity={2.4} color="#F5F5EF" />
        <directionalLight position={[-5, -4, -3]} intensity={1.8} color="#C5F36B" />
        <pointLight position={[2, -2, 3]} intensity={1.4} color="#C5F36B" />
        <KineticSculpture />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
