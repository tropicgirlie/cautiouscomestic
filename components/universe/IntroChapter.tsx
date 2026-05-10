"use client";

import { useEffect, useRef, useState } from "react";
import { useUniverseStore } from "./chaptersStore";

export function IntroChapter() {
  const setCaption = useUniverseStore((s) => s.setCaption);
  const beginTransition = useUniverseStore((s) => s.beginTransition);
  const skipToExplore = useUniverseStore((s) => s.skipToExplore);
  const reducedMotion = useUniverseStore((s) => s.reducedMotion);
  const previewRef = useRef<HTMLDivElement>(null);
  const [previewOn, setPreviewOn] = useState(false);

  useEffect(() => {
    setCaption(
      "Scroll slowly. Somewhere in the scroll, another you flickers — a preview, not a verdict.",
    );
  }, [setCaption]);

  useEffect(() => {
    if (reducedMotion) return;
    const el = previewRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((e) => e.isIntersecting && e.intersectionRatio > 0.35);
        setPreviewOn(hit);
      },
      { threshold: [0, 0.35, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion]);

  return (
    <main
      id="universe-main"
      className="relative z-10 min-h-[320vh] bg-[var(--color-bg)] pb-40"
      tabIndex={-1}
    >
      <header className="mx-auto flex max-w-3xl flex-col gap-4 px-6 pb-10 pt-16">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
          Archive — Universe
        </p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          What we call the universe
        </h1>
        <p className="text-lg text-[var(--color-muted)]">
          A woman thinks in constellations: placenta, breath, distance, love. The sky answers
          with versions of her that stayed behind in other rooms.
        </p>
      </header>

      <section className="mx-auto max-w-3xl space-y-6 px-6 py-24">
        <h2 className="text-2xl font-medium">Thoughts before sleep</h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          The universe is not only telescopes. It is the first map you drew inside your body, the
          warm proof that something once fed you while you were still becoming a name.
        </p>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Scroll as if you are brushing dust from negatives. Each band of light is a different way
          we translate the same ache: vastness outside, vastness inside.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <div
          ref={previewRef}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#1a1430] to-[#05060a] p-10 md:p-16"
          aria-label="Memory preview: alternate self"
        >
          <p className="max-w-xl text-sm text-[var(--color-muted)]">
            When the scroll brings this card centered, a brief double appears — not prophecy, only
            pattern recognition.
          </p>
          <div
            className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
              reducedMotion ? "opacity-0" : previewOn ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          >
            <div className="h-48 w-48 rounded-full border border-[var(--color-accent)]/60 bg-[radial-gradient(circle_at_30%_30%,rgba(201,162,39,0.35),transparent_55%)] blur-[0.5px] shadow-[0_0_80px_rgba(107,92,231,0.35)]" />
            <p className="absolute text-center text-xs uppercase tracking-[0.35em] text-[var(--color-accent)]">
              Another you — two breaths, same orbit
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-6 px-6 py-24">
        <h2 className="text-2xl font-medium">Close your eyes</h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          The joystick was always there: thumb on a small sun, steering drift. When she closes her
          eyes, the archive hands you the stick. Each planet is another grammar for the same
          universe.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            className="rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.01] active:scale-[0.99]"
            onClick={() => beginTransition()}
          >
            Close her eyes — enter drift
          </button>
          <button
            type="button"
            className="rounded-lg border border-white/20 px-5 py-3 text-sm text-[var(--color-muted)] hover:border-white/40 hover:text-[var(--color-text)]"
            onClick={() => skipToExplore()}
          >
            Skip to galaxy controls
          </button>
        </div>
      </section>
    </main>
  );
}
