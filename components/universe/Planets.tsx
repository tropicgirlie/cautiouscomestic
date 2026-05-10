"use client";

import { forwardRef } from "react";
import * as THREE from "three";
import { PLANETS } from "./planetsManifest";

export const Planets = forwardRef<THREE.Group>(function Planets(_, ref) {
  return (
    <group ref={ref}>
      {PLANETS.map((p) => (
        <mesh
          key={p.id}
          position={p.position}
          userData={{ planetId: p.id }}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[1.35, 40, 40]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.emissive}
            emissiveIntensity={0.55}
            roughness={0.45}
            metalness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
});
