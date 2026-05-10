"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
  readPrefersReducedMotion,
  subscribePrefersReducedMotion,
  useUniverseStore,
} from "./chaptersStore";
import { CaptionBar } from "./CaptionBar";
import { ExploreScene } from "./ExploreScene";
import { IntroChapter } from "./IntroChapter";
import { PlanetOverlay } from "./PlanetOverlay";
import { TransitionChapter } from "./TransitionChapter";

export default function UniverseClient() {
  const chapter = useUniverseStore((s) => s.chapter);
  const setReducedMotion = useUniverseStore((s) => s.setReducedMotion);
  const skipToExplore = useUniverseStore((s) => s.skipToExplore);
  const setCaption = useUniverseStore((s) => s.setCaption);

  useEffect(() => {
    setReducedMotion(readPrefersReducedMotion());
    return subscribePrefersReducedMotion(setReducedMotion);
  }, [setReducedMotion]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("start") === "galaxy") {
      skipToExplore();
      setCaption(
        "Started in the field. Gamepad stick or WASD to drift; A or Space on a planet to land.",
      );
    }
  }, [skipToExplore, setCaption]);

  const showCanvas = chapter === "explore" || chapter === "planet";
  const skipHref =
    chapter === "explore" || chapter === "planet"
      ? "#universe-field"
      : "#universe-main";

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <Link
        href="/"
        className="fixed right-3 top-3 z-[70] rounded-md border border-white/15 bg-black/55 px-3 py-2 text-xs font-medium text-[var(--color-text)] shadow-sm backdrop-blur-sm transition hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
      >
        Curlita home
      </Link>
      <a
        href={skipHref}
        className="fixed left-3 top-3 z-[70] -translate-y-28 rounded-md bg-[var(--color-accent)] px-3 py-2 text-sm font-medium text-black transition-transform focus:translate-y-0 focus:outline-none"
      >
        Skip to main story
      </a>

      <CaptionBar />

      {chapter === "intro" ? <IntroChapter /> : null}
      {chapter === "transition" ? <TransitionChapter /> : null}

      {showCanvas ? (
        <div id="universe-field" className="fixed inset-0 z-30" tabIndex={-1}>
          <ExploreScene />
          <PlanetOverlay />
          <div className="pointer-events-none absolute left-0 right-0 top-3 z-40 flex justify-center px-4">
            <p className="rounded-full border border-white/10 bg-black/50 px-4 py-2 text-center text-xs text-[var(--color-muted)] backdrop-blur-sm md:text-sm">
              Desktop: gamepad recommended · WASD move · Q/E vertical · Space/Aim center to land
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
