"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useUniverseStore } from "./chaptersStore";
import { getPlanetById } from "./planetsManifest";

export function PlanetOverlay() {
  const chapter = useUniverseStore((s) => s.chapter);
  const currentPlanetId = useUniverseStore((s) => s.currentPlanetId);
  const closePlanet = useUniverseStore((s) => s.closePlanet);
  const setCaption = useUniverseStore((s) => s.setCaption);

  const open = chapter === "planet";
  const planet = getPlanetById(currentPlanetId);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          closePlanet();
          setCaption(
            "Back among the drift. Aim toward another world when you are ready.",
          );
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 max-h-[85vh] w-[min(92vw,520px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-white/10 bg-[#0b0c12] p-6 text-[var(--color-text)] shadow-2xl outline-none"
          aria-describedby="planet-dialog-desc"
        >
          <Dialog.Description
            id="planet-dialog-desc"
            className="sr-only"
          >
            {planet
              ? `Expanded view: ${planet.title}. ${planet.tagline}`
              : "Planet details"}
          </Dialog.Description>
          <Dialog.Title className="text-2xl font-semibold tracking-tight">
            {planet?.title ?? "Unknown world"}
          </Dialog.Title>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[var(--color-accent)]">
            {planet?.representation ?? ""}
          </p>
          <p className="mt-3 text-sm text-[var(--color-muted)]">{planet?.tagline}</p>
          <div className="mt-6 space-y-4 text-[var(--color-muted)] leading-relaxed">
            {planet?.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Dialog.Close asChild>
              <button
                type="button"
                className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-black"
              >
                Return to drift
              </button>
            </Dialog.Close>
            <Dialog.Close asChild>
              <button
                type="button"
                className="rounded-lg border border-white/20 px-4 py-2 text-sm text-[var(--color-muted)] hover:border-white/40"
              >
                Close
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
