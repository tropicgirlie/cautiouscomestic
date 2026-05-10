"use client";

import dynamic from "next/dynamic";

const UniverseClient = dynamic(
  () => import("@/components/universe/UniverseClient"),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex min-h-screen items-center justify-center bg-[var(--color-bg)] text-[var(--color-muted)]"
        role="status"
        aria-live="polite"
      >
        Loading Universe…
      </div>
    ),
  },
);

export function UniverseGate() {
  return <UniverseClient />;
}
