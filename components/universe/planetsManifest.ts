export type PlanetContent = {
  id: string;
  title: string;
  tagline: string;
  representation: string;
  position: [number, number, number];
  color: string;
  emissive: string;
  body: string[];
};

export const PLANETS: PlanetContent[] = [
  {
    id: "stories",
    title: "Constellation of stories",
    tagline: "Past selves leave traces in the light.",
    representation: "Memory as sky",
    position: [-18, 4, -32],
    color: "#2a3f6f",
    emissive: "#4c6fd4",
    body: [
      "Here the universe is what we tell each other after dark: myths, warnings, jokes, confessions.",
      "Each star is a version of you that stayed behind in a room, a city, a sentence you never sent.",
    ],
  },
  {
    id: "math",
    title: "Orb of equations",
    tagline: "Order without tenderness.",
    representation: "Physics and pattern",
    position: [22, -2, -28],
    color: "#1e2d2a",
    emissive: "#3de8c0",
    body: [
      "The universe as a sheet of laws: curvature, probability, heat dying toward stillness.",
      "Beautiful, cold, honest — and still incomplete next to the ache of being someone.",
    ],
  },
  {
    id: "body",
    title: "Warm satellite",
    tagline: "The first cosmos was inside.",
    representation: "Body as cosmos",
    position: [6, -12, -18],
    color: "#4a1f2f",
    emissive: "#ff6b8a",
    body: [
      "Blood tides, neural weather, the small sun of metabolism — reminders that 'universe' is not only out there.",
      "Placenta, breath, pulse: evidence that vastness also folds inward.",
    ],
  },
  {
    id: "dream",
    title: "Violet drift",
    tagline: "Alternate you, half-asleep.",
    representation: "Dream logic",
    position: [-10, 10, -12],
    color: "#2d1f4a",
    emissive: "#b88cff",
    body: [
      "A place where causality loosens. You meet yourself with a different choice, a different door.",
      "The universe as the mind rehearsing futures until one hardens into real life.",
    ],
  },
  {
    id: "silence",
    title: "Quiet moon",
    tagline: "What remains when names fall away.",
    representation: "Silence",
    position: [-26, -8, -10],
    color: "#222228",
    emissive: "#d0d4e8",
    body: [
      "Not empty — full of room. The universe as the pause between heartbeats where nothing needs to be solved.",
      "Close your eyes here: you are still a galaxy, just listening.",
    ],
  },
];

export function getPlanetById(id: string | null) {
  if (!id) return null;
  return PLANETS.find((p) => p.id === id) ?? null;
}
