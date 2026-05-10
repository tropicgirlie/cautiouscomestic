"use client";

import { useEffect } from "react";
import { useUniverseStore } from "./chaptersStore";

export function TransitionChapter() {
  const finishTransition = useUniverseStore((s) => s.finishTransition);
  const reducedMotion = useUniverseStore((s) => s.reducedMotion);

  useEffect(() => {
    const delay = reducedMotion ? 700 : 2400;
    const id = window.setTimeout(() => finishTransition(), delay);
    return () => window.clearTimeout(id);
  }, [finishTransition, reducedMotion]);

  return (
    <div
      className="fixed inset-0 z-20 flex flex-col items-center justify-center bg-black text-center"
      role="presentation"
    >
      <div
        className={`max-w-lg px-8 text-lg text-white/90 md:text-xl ${
          reducedMotion ? "" : "animate-pulse"
        }`}
      >
        She closes her eyes. The horizon folds into starlight.
      </div>
      <p className="mt-8 text-sm text-white/45">
        {reducedMotion ? "Entering drift…" : "Hold — the field is assembling."}
      </p>
    </div>
  );
}
