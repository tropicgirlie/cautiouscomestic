"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { Starfield } from "./Starfield";
import { Planets } from "./Planets";
import { CameraRig } from "./CameraRig";
import { PostEffects } from "./PostEffects";
import { useGamepadAxes } from "./useGamepadAxes";
import { useKeyboardFlight } from "./useKeyboardFlight";
import { useUniverseStore } from "./chaptersStore";
import { PLANETS } from "./planetsManifest";
import type { GamepadSample } from "./useGamepadAxes";
import type { KeysState } from "./useKeyboardFlight";

type RayProps = {
  planetsRef: React.RefObject<THREE.Group | null>;
  getGamepad: () => GamepadSample;
  getKeys: () => KeysState;
};

function PlanetRaycast({ planetsRef, getGamepad, getKeys }: RayProps) {
  const { camera } = useThree();
  const openPlanet = useUniverseStore((s) => s.openPlanet);
  const setCaption = useUniverseStore((s) => s.setCaption);

  const raycaster = useRef(new THREE.Raycaster());
  const direction = useRef(new THREE.Vector3());
  const wasPressed = useRef(false);
  const hoveredId = useRef<string | null>(null);

  useFrame(() => {
    if (useUniverseStore.getState().chapter !== "explore") {
      wasPressed.current = false;
      return;
    }
    const group = planetsRef.current;
    if (!group) return;

    camera.getWorldDirection(direction.current);
    raycaster.current.set(camera.position, direction.current);

    const meshes: THREE.Object3D[] = [];
    group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) meshes.push(obj);
    });

    const hits = raycaster.current.intersectObjects(meshes, false);
    const id = (hits[0]?.object.userData.planetId as string | undefined) ?? null;

    if (id !== hoveredId.current) {
      hoveredId.current = id;
      if (id) {
        const title = PLANETS.find((p) => p.id === id)?.title ?? id;
        setCaption(
          `Nearest light: ${title}. Center it and press A (gamepad) or Space to land.`,
        );
      } else {
        setCaption(
          "Drift through the field. Aim toward a bright world to read how we picture the universe.",
        );
      }
    }

    const gp = getGamepad();
    const k = getKeys();
    const pressed = gp.buttonA || k.action;
    if (pressed && !wasPressed.current && id) {
      openPlanet(id);
    }
    wasPressed.current = pressed;
  });

  return null;
}

export function ExploreScene() {
  const reducedMotion = useUniverseStore((s) => s.reducedMotion);
  const flightEnabled = useUniverseStore((s) => s.chapter === "explore");
  const { getSample } = useGamepadAxes();
  const { getKeys } = useKeyboardFlight(flightEnabled);
  const planetsRef = useRef<THREE.Group>(null);

  return (
    <Canvas
      className="h-full w-full touch-none"
      camera={{ position: [0, 2, 18], fov: 58, near: 0.1, far: 320 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#05060a"]} />
      <fog attach="fog" args={["#05060a", 60, 210]} />
      <ambientLight intensity={0.22} />
      <directionalLight position={[14, 26, 10]} intensity={1.25} />
      <Starfield />
      <Planets ref={planetsRef} />
      <CameraRig
        reducedMotion={reducedMotion}
        getGamepad={getSample}
        getKeys={getKeys}
      />
      <PlanetRaycast
        planetsRef={planetsRef}
        getGamepad={getSample}
        getKeys={getKeys}
      />
      <Suspense fallback={null}>
        <PostEffects enabled reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}
