"use client";

import { useUniverseStore } from "./chaptersStore";

export function CaptionBar() {
  const caption = useUniverseStore((s) => s.caption);

  return (
    <div
      className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-black/55 px-4 py-3 text-sm text-[var(--color-text)] backdrop-blur-sm md:text-base"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {caption}
    </div>
  );
}
