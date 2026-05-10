"use client";

import { useEffect, useRef } from "react";

export type KeysState = {
  forward: boolean;
  back: boolean;
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  action: boolean;
};

const initial: KeysState = {
  forward: false,
  back: false,
  left: false,
  right: false,
  up: false,
  down: false,
  action: false,
};

/**
 * WASD / arrows + Space / Enter as action. QE optional vertical in ExploreScene.
 */
export function useKeyboardFlight(enabled: boolean) {
  const keys = useRef<KeysState>({ ...initial });

  useEffect(() => {
    if (!enabled) {
      keys.current = { ...initial };
      return;
    }

    const down = (e: KeyboardEvent) => {
      if (e.repeat) return;
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          keys.current.forward = true;
          break;
        case "KeyS":
        case "ArrowDown":
          keys.current.back = true;
          break;
        case "KeyA":
        case "ArrowLeft":
          keys.current.left = true;
          break;
        case "KeyD":
        case "ArrowRight":
          keys.current.right = true;
          break;
        case "KeyQ":
          keys.current.down = true;
          break;
        case "KeyE":
          keys.current.up = true;
          break;
        case "Space":
        case "Enter":
          keys.current.action = true;
          e.preventDefault();
          break;
        default:
          break;
      }
    };

    const up = (e: KeyboardEvent) => {
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          keys.current.forward = false;
          break;
        case "KeyS":
        case "ArrowDown":
          keys.current.back = false;
          break;
        case "KeyA":
        case "ArrowLeft":
          keys.current.left = false;
          break;
        case "KeyD":
        case "ArrowRight":
          keys.current.right = false;
          break;
        case "KeyQ":
          keys.current.down = false;
          break;
        case "KeyE":
          keys.current.up = false;
          break;
        case "Space":
        case "Enter":
          keys.current.action = false;
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [enabled]);

  const getKeys = () => keys.current;

  const consumeAction = () => {
    if (keys.current.action) {
      keys.current.action = false;
      return true;
    }
    return false;
  };

  return { getKeys, consumeAction };
}
