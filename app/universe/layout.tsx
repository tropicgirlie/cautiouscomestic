import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Universe — Curlita",
  description:
    "Navigate as a galaxy through stars and planets. Each world is another way we picture the universe.",
};

export default function UniverseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
