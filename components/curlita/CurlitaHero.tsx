"use client";

import { motion, useReducedMotion } from "framer-motion";

const LETTERS = "Curlita".split("");

function prng(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

type StrandConfig = {
  seed: number;
  delay: number;
  finalRotate: number;
  finalX: string;
  finalY: string;
  height: string;
};

function strandConfigsForLetter(letterIndex: number): StrandConfig[] {
  const base = letterIndex * 50;
  return [0, 1, 2, 3].map((k) => ({
    seed: base + k * 7,
    delay: 0.08 * letterIndex + k * 0.05,
    finalRotate: -18 + prng(base + k) * 36,
    finalX: `${-35 + prng(base + k + 1) * 70}%`,
    finalY: `${-20 + prng(base + k + 2) * 55}%`,
    height: `${85 + prng(base + k + 3) * 40}%`,
  }));
}

function CurlStrand({
  cfg,
  reduce,
}: {
  cfg: StrandConfig;
  reduce: boolean;
}) {
  const ix = -200 + prng(cfg.seed) * 400;
  const iy = -220 + prng(cfg.seed + 11) * 320;
  const ir = -140 + prng(cfg.seed + 22) * 280;

  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-full block w-[0.22em] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#3d2914] via-[#6b4423] to-[#2a1810] shadow-sm"
      style={{ height: cfg.height, originY: "100%" }}
      initial={
        reduce
          ? { x: cfg.finalX, y: cfg.finalY, rotate: cfg.finalRotate, opacity: 0.85 }
          : { x: ix, y: iy, rotate: ir, opacity: 0 }
      }
      animate={{ x: cfg.finalX, y: cfg.finalY, rotate: cfg.finalRotate, opacity: 0.9 }}
      transition={
        reduce
          ? { duration: 0 }
          : { type: "spring", stiffness: 38, damping: 18, mass: 1.1, delay: cfg.delay }
      }
    />
  );
}

export function CurlitaHero() {
  const reduce = useReducedMotion();

  return (
    <header className="relative isolate overflow-hidden bg-[var(--color-curl-cream)] px-4 pb-24 pt-16 md:pb-32 md:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, #7c3f2e 0, transparent 45%),
            radial-gradient(circle at 80% 30%, #5c2a38 0, transparent 40%),
            radial-gradient(circle at 50% 90%, #2f241c 0, transparent 50%)`,
        }}
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <p className="mb-6 max-w-xl text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-curl-muted)]">
          Porosity-first care for textured &amp; Afro hair
        </p>

        <div className="relative mb-8 select-none">
          <h1 className="flex flex-wrap items-end justify-center gap-y-2 font-[family-name:var(--font-display)] text-[clamp(3.25rem,12vw,7.5rem)] font-semibold leading-none tracking-tight text-[var(--color-curl-ink)]">
            {LETTERS.map((char, i) => (
              <span key={`${char}-${i}`} className="relative inline-flex justify-center px-[0.03em]">
                {strandConfigsForLetter(i).map((cfg, j) => (
                  <CurlStrand key={j} cfg={cfg} reduce={!!reduce} />
                ))}
                <motion.span
                  className="relative z-10 inline-block"
                  initial={reduce ? false : { y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 120, damping: 16, delay: 0.65 + i * 0.04 }
                  }
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <motion.p
          className="max-w-lg text-balance text-lg text-[var(--color-curl-body)] md:text-xl"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: reduce ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          Mixed roots, tight coils, loose curls: one place to learn how your strands drink moisture,
          what oils play nice, and how to build a routine that respects your texture.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 1.2, duration: 0.45 }}
        >
          <a
            href="#porosity"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--color-curl-ink)] px-6 py-2.5 text-sm font-semibold text-[var(--color-curl-cream)] outline-offset-4 transition hover:bg-[#2c2118] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-curl-ink)]"
          >
            Measure porosity
          </a>
          <a
            href="#story"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-curl-ink)]/20 bg-white/70 px-6 py-2.5 text-sm font-semibold text-[var(--color-curl-ink)] outline-offset-4 backdrop-blur transition hover:border-[var(--color-curl-ink)]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-curl-ink)]"
          >
            Read the story
          </a>
        </motion.div>
      </div>
    </header>
  );
}
