"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BOX = { x: 8, y: 4.5, near: 2, far: 16 };

/**
 * Sparse atmospheric depth field in camera space (inspired by our 3D logistics stage).
 * Renders faint drifting motes without placing an obstructive 3D object in the hero.
 */
function AtmosphericDust({ count = 130 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const rand = seeded(17);
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() * 2 - 1) * BOX.x;
      positions[i * 3 + 1] = (rand() * 2 - 1) * BOX.y;
      positions[i * 3 + 2] = -(BOX.near + rand() * (BOX.far - BOX.near));
      seeds[i] = rand();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.userData.seeds = seeds;
    return g;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#d9e8b8",
        size: 0.032,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        toneMapped: false,
      }),
    []
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const seeds = geometry.userData.seeds as Float32Array;

    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      let x = arr[i * 3] - (0.1 + s * 0.16) * delta;
      let y = arr[i * 3 + 1] + (0.03 + s * 0.05) * delta;
      if (x < -BOX.x) x += BOX.x * 2;
      if (y > BOX.y) y -= BOX.y * 2;
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
    }
    attr.needsUpdate = true;

    if (ref.current) {
      ref.current.rotation.y = state.pointer.x * 0.03;
      ref.current.rotation.x = state.pointer.y * -0.02;
    }
  });

  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false} />;
}

export function HeroAtmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 0], fov: 36 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      >
        <AtmosphericDust />
      </Canvas>
    </div>
  );
}
