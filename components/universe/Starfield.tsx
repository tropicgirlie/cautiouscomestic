"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useUniverseStore } from "./chaptersStore";

function randomSpherePoint(
  out: THREE.Vector3,
  radius: number,
  rng: () => number,
) {
  const u = rng() * 2 - 1;
  const t = rng() * Math.PI * 2;
  const p = Math.sqrt(Math.max(0, 1 - u * u));
  out.set(Math.cos(t) * p * radius, u * radius, Math.sin(t) * p * radius);
  return out;
}

export function Starfield() {
  const reducedMotion = useUniverseStore((s) => s.reducedMotion);
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = reducedMotion ? 900 : 5200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const v = new THREE.Vector3();
    const c = new THREE.Color();
    const rng = (() => {
      let s = 123456789;
      return () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
    })();

    for (let i = 0; i < count; i++) {
      randomSpherePoint(v, 80 + rng() * 120, rng);
      positions[i * 3] = v.x;
      positions[i * 3 + 1] = v.y;
      positions[i * 3 + 2] = v.z;

      const t = rng();
      if (t < 0.08) {
        c.set("#f6e7a9");
      } else if (t < 0.18) {
        c.set("#9fb7ff");
      } else {
        c.set("#dfe6ff").multiplyScalar(0.35 + rng() * 0.45);
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { positions, colors };
  }, [reducedMotion]);

  useFrame((_, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    const speed = reducedMotion ? 0.008 : 0.02;
    mesh.rotation.y += delta * speed;
  });

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [positions, colors]);

  return (
    <points
      ref={ref}
      key={reducedMotion ? "stars-rm" : "stars-full"}
      geometry={geom}
      frustumCulled={false}
    >
      <pointsMaterial
        size={reducedMotion ? 0.12 : 0.09}
        vertexColors
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
