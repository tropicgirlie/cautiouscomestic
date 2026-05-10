import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hair education — Curlita",
  description:
    "Porosity-first education for Afro-textured and mixed hair: routines, oils, and the story behind the strands.",
};

export default function HairLayout({ children }: { children: React.ReactNode }) {
  return children;
}
