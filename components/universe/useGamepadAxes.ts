"use client";

import { useCallback, useEffect, useRef } from "react";

export type GamepadSample = {
  x: number;
  y: number;
  buttonA: boolean;
  buttonB: boolean;
};

const DEAD = 0.16;

function applyDeadzone(v: number, dead: number) {
  if (Math.abs(v) < dead) return 0;
  const sign = v < 0 ? -1 : 1;
  return sign * ((Math.abs(v) - dead) / (1 - dead));
}

/**
 * Polls the first connected standard gamepad. Values are smoothed for feel.
 * Intended to be read from useFrame via getSample() to avoid React re-renders per tick.
 */
export function useGamepadAxes() {
  const latest = useRef<GamepadSample>({
    x: 0,
    y: 0,
    buttonA: false,
    buttonB: false,
  });

  const raf = useRef<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const pads = navigator.getGamepads?.() ?? [];
      const pad = pads.find(Boolean) ?? null;

      if (!pad) {
        latest.current = { x: 0, y: 0, buttonA: false, buttonB: false };
      } else {
        const ax0 = applyDeadzone(pad.axes[0] ?? 0, DEAD);
        const ax1 = applyDeadzone(pad.axes[1] ?? 0, DEAD);
        latest.current = {
          x: ax0,
          y: ax1,
          buttonA: Boolean(pad.buttons[0]?.pressed),
          buttonB: Boolean(pad.buttons[1]?.pressed),
        };
      }

      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const getSample = useCallback(() => latest.current, []);

  return { getSample };
}
