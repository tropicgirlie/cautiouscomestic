"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import type { GamepadSample } from "./useGamepadAxes";
import type { KeysState } from "./useKeyboardFlight";
import { useUniverseStore } from "./chaptersStore";

type Props = {
  reducedMotion: boolean;
  getGamepad: () => GamepadSample;
  getKeys: () => KeysState;
};

export function CameraRig({ reducedMotion, getGamepad, getKeys }: Props) {
  const { camera } = useThree();
  const active = useUniverseStore((s) => s.chapter === "explore");
  const yaw = useRef(0);
  const pitch = useRef(0);

  const forward = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3(0, 1, 0));
  const vel = useRef(new THREE.Vector3());

  /* eslint-disable react-hooks/immutability -- R3F mutates the active camera in useFrame */
  useFrame((_, delta) => {
    if (!active) return;
    const cam = camera as THREE.PerspectiveCamera;

    const gp = getGamepad();
    const k = getKeys();

    const turnScale = reducedMotion ? 0.9 : 1.35;
    yaw.current -= gp.x * delta * turnScale;
    pitch.current -= gp.y * delta * turnScale * 0.78;
    pitch.current = THREE.MathUtils.clamp(pitch.current, -1.15, 1.15);

    cam.rotation.order = "YXZ";
    cam.rotation.y = yaw.current;
    cam.rotation.x = pitch.current;

    const moveSpeed = reducedMotion ? 7 : 11;
    const strafeSpeed = reducedMotion ? 6 : 9;

    cam.getWorldDirection(forward.current);
    right.current.crossVectors(forward.current, up.current).normalize();

    const thrust =
      (k.forward ? 1 : 0) -
      (k.back ? 1 : 0) +
      (gp.y < -0.2 ? -gp.y : 0) * 0.35;
    const strafe =
      (k.right ? 1 : 0) -
      (k.left ? 1 : 0) +
      gp.x * 0.55;
    const lift = (k.up ? 1 : 0) - (k.down ? 1 : 0);

    vel.current.set(0, 0, 0);
    vel.current.addScaledVector(forward.current, thrust * moveSpeed * delta);
    vel.current.addScaledVector(right.current, strafe * strafeSpeed * delta);
    vel.current.y += lift * moveSpeed * delta * 0.55;

    cam.position.add(vel.current);
  });
  /* eslint-enable react-hooks/immutability */

  return null;
}
