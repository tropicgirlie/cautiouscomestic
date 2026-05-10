import { create } from "zustand";

export type Chapter = "intro" | "transition" | "explore" | "planet";

type UniverseState = {
  chapter: Chapter;
  currentPlanetId: string | null;
  reducedMotion: boolean;
  caption: string;
  setCaption: (caption: string) => void;
  beginTransition: () => void;
  finishTransition: () => void;
  skipToExplore: () => void;
  openPlanet: (id: string) => void;
  closePlanet: () => void;
  setReducedMotion: (value: boolean) => void;
};

export const useUniverseStore = create<UniverseState>((set) => ({
  chapter: "intro",
  currentPlanetId: null,
  reducedMotion: false,
  caption:
    "Scroll slowly. Somewhere in the scroll, another you flickers — a preview, not a verdict.",
  setCaption: (caption) => set({ caption }),
  beginTransition: () =>
    set({
      chapter: "transition",
      caption: "She closes her eyes. The horizon folds into starlight.",
    }),
  finishTransition: () =>
    set({
      chapter: "explore",
      currentPlanetId: null,
      caption:
        "You drift as a galaxy. Gamepad stick or WASD to move; look toward a planet and press A or Space to land.",
    }),
  skipToExplore: () =>
    set({
      chapter: "explore",
      currentPlanetId: null,
      caption:
        "Explore: gamepad stick or WASD. Aim at a planet; A or Space to open its story.",
    }),
  openPlanet: (id) =>
    set({
      chapter: "planet",
      currentPlanetId: id,
      caption: "Planet opened. Escape or Close returns you to the drift.",
    }),
  closePlanet: () =>
    set({
      chapter: "explore",
      currentPlanetId: null,
      caption:
        "Back among the drift. Find another world — each is a different way we picture the universe.",
    }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
}));

export function readPrefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function subscribePrefersReducedMotion(
  onChange: (reduced: boolean) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const apply = () => onChange(mq.matches);
  apply();
  mq.addEventListener("change", apply);
  return () => mq.removeEventListener("change", apply);
}
