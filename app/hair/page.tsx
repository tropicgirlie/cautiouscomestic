import Image from "next/image";
import { CurlitaHero } from "@/components/curlita/CurlitaHero";

export default function Home() {
  return (
    <>
      <CurlitaHero />
      <main id="main" className="flex flex-1 flex-col">
        <section
          id="story"
          className="border-t border-[var(--color-curl-line)] bg-[var(--color-curl-panel)] px-4 py-16 md:py-24"
          aria-labelledby="story-heading"
        >
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center md:gap-14">
            <div>
              <h2
                id="story-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-curl-ink)] md:text-4xl"
              >
                The story lives in the strand
              </h2>
              <p className="mt-4 text-pretty leading-relaxed">
                Afro-textured hair is not a trend: it is genetics, climate, and culture braided
                together. For mixed and Black communities, wearing natural texture has often meant
                navigating bias while still needing real answers about moisture, breakage, and
                scalp health.
              </p>
              <p className="mt-4 text-pretty leading-relaxed">
                <strong className="font-semibold text-[var(--color-curl-ink)]">Curlita</strong>{" "}
                starts from that lived reality—then opens the door for anyone with tight curls or
                waves who wants porosity-smart care, not one-size “curly girl” marketing.
              </p>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-[var(--color-curl-line)] bg-white shadow-sm">
              <Image
                src="/collage-curls.png"
                alt="Collage of women with diverse curly and coily natural hairstyles"
                width={900}
                height={1100}
                className="h-auto w-full object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <figcaption className="border-t border-[var(--color-curl-line)] px-4 py-3 text-sm text-[var(--color-curl-muted)]">
                Texture is plural: coils, curls, and protective styles all belong here.
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          className="px-4 py-16 md:py-24"
          aria-labelledby="texture-heading"
        >
          <div className="mx-auto max-w-5xl">
            <h2
              id="texture-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-curl-ink)] md:text-4xl"
            >
              How we talk about texture here
            </h2>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed">
              Numbers (2A–4C) can help, but daily care comes down to pattern, density, and how your
              cuticle behaves. Use the chart as a mirror—not a box.
            </p>
            <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
              <figure className="overflow-hidden rounded-2xl border border-[var(--color-curl-line)] bg-white shadow-sm">
                <Image
                  src="/hair-type-icons.png"
                  alt="Line icons for Protective, Coily, Curly, and Wavy hair categories"
                  width={800}
                  height={220}
                  className="h-auto w-full bg-neutral-50 object-contain p-6"
                />
                <figcaption className="border-t border-[var(--color-curl-line)] px-4 py-3 text-sm text-[var(--color-curl-muted)]">
                  Quick orientation: protective styles, coily, curly, and wavy journeys.
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-[var(--color-curl-line)] bg-white shadow-sm">
                <Image
                  src="/hair-type-chart.png"
                  alt="Hair type chart from straight through wavy, curly, and coily textures with example photos"
                  width={900}
                  height={700}
                  className="h-auto w-full object-cover"
                />
                <figcaption className="border-t border-[var(--color-curl-line)] px-4 py-3 text-sm text-[var(--color-curl-muted)]">
                  Reference chart: compare shrinkage, definition, and frizz patterns—not just letters.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section
          id="porosity"
          className="border-t border-[var(--color-curl-line)] bg-[var(--color-curl-panel)] px-4 py-16 md:py-24"
          aria-labelledby="porosity-heading"
        >
          <div className="mx-auto max-w-5xl">
            <h2
              id="porosity-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-curl-ink)] md:text-4xl"
            >
              Porosity: how your hair drinks (and loses) water
            </h2>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed">
              Porosity is about the cuticle—how lifted or tight it is. It shifts with color,
              heat, weather, and health. Retest when your routine or hair changes in a big way.
            </p>

            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <article className="rounded-2xl border border-[var(--color-curl-line)] bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[var(--color-curl-ink)]">Float test (at home)</h3>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed md:text-base">
                  <li>Shampoo a small shed strand so it is clean, no conditioner.</li>
                  <li>Fill a glass with room-temperature water.</li>
                  <li>Drop the strand in and wait 3–5 minutes without touching the glass.</li>
                  <li>
                    <strong className="text-[var(--color-curl-ink)]">Floats:</strong> often low
                    porosity · <strong className="text-[var(--color-curl-ink)]">Suspends:</strong>{" "}
                    medium · <strong className="text-[var(--color-curl-ink)]">Sinks fast:</strong>{" "}
                    often high (protein- or damage-influenced strands can skew results).
                  </li>
                </ol>
                <p className="mt-4 text-sm text-[var(--color-curl-muted)]">
                  Pair the float test with how products behave: buildup vs instant absorption, how
                  long moisture lasts, and whether lightweight or rich layers win for you.
                </p>
              </article>

              <figure className="overflow-hidden rounded-2xl border border-[var(--color-curl-line)] bg-white shadow-sm">
                <Image
                  src="/porosity-float-test.png"
                  alt="Infographic: hair strand floating for low porosity, suspended for normal, sunk for high"
                  width={900}
                  height={700}
                  className="h-auto w-full object-cover"
                />
                <figcaption className="border-t border-[var(--color-curl-line)] px-4 py-3 text-sm text-[var(--color-curl-muted)]">
                  Visual cheat sheet for reading the glass after a few minutes.
                </figcaption>
              </figure>
            </div>

            <figure className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-[var(--color-curl-line)] bg-white shadow-sm">
              <Image
                src="/low-porosity-routine.png"
                alt="Low porosity weekly routine infographic with wash day and refresh steps"
                width={900}
                height={900}
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-[var(--color-curl-line)] px-4 py-3 text-sm text-[var(--color-curl-muted)]">
                Example rhythm for low porosity: light leave-ins, heat-assisted deep conditioning,
                and clarifying on a schedule that matches your buildup.
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="oils"
          className="px-4 py-16 md:py-24"
          aria-labelledby="oils-heading"
        >
          <div className="mx-auto max-w-5xl">
            <h2
              id="oils-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-curl-ink)] md:text-4xl"
            >
              Oils &amp; layers: match weight to porosity
            </h2>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed">
              Oils do not moisturize by themselves—they seal water in (or out). Heavier butters and
              oils can fight with low porosity hair; high porosity hair often tolerates richer
              seals but still needs water-first layering.
            </p>

            <div className="mt-10 overflow-x-auto rounded-2xl border border-[var(--color-curl-line)] bg-white shadow-sm">
              <table className="min-w-[520px] w-full border-collapse text-left text-sm md:text-base">
                <caption className="sr-only">
                  Summary of oil tendencies for low versus high porosity hair
                </caption>
                <thead>
                  <tr className="border-b border-[var(--color-curl-line)] bg-[var(--color-curl-cream)]">
                    <th scope="col" className="px-4 py-3 font-semibold text-[var(--color-curl-ink)]">
                      Porosity tendency
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-[var(--color-curl-ink)]">
                  Often likes
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-[var(--color-curl-ink)]">
                  Watch-outs
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[var(--color-curl-line)]">
                    <th scope="row" className="px-4 py-3 font-semibold text-[var(--color-curl-ink)]">
                      Low
                    </th>
                    <td className="px-4 py-3">
                      Lightweight oils (grapeseed, argan), humectants in humid weather, heat during
                      deep conditioning, clarifying when creams sit on top.
                    </td>
                    <td className="px-4 py-3">Heavy butters/oils that coat without water underneath.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 font-semibold text-[var(--color-curl-ink)]">
                      High
                    </th>
                    <td className="px-4 py-3">
                      Richer creams and butters after water, protein when strands feel mushy,
                      layering to slow moisture loss.
                    </td>
                    <td className="px-4 py-3">
                      Skipping water-only refreshers; protein overload if every step is strengthening.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <figure className="mt-10 overflow-hidden rounded-2xl border border-[var(--color-curl-line)] bg-white shadow-sm">
              <Image
                src="/porosity-oils.png"
                alt="Infographic comparing oils to favor or avoid for high versus low porosity hair"
                width={1000}
                height={1200}
                className="h-auto w-full object-cover"
                sizes="(max-width: 768px) 100vw, 900px"
              />
              <figcaption className="border-t border-[var(--color-curl-line)] px-4 py-3 text-sm text-[var(--color-curl-muted)]">
                Use charts like this as conversation starters—your climate, scalp, and styling
                choices still get a vote.
              </figcaption>
            </figure>
          </div>
        </section>

        <footer className="border-t border-[var(--color-curl-line)] bg-[var(--color-curl-ink)] px-4 py-10 text-sm text-[#e7ddd2]">
          <div className="mx-auto max-w-3xl text-pretty">
            <p className="font-medium text-white">Educational use only</p>
            <p className="mt-2 opacity-90">
              Curlita shares general hair-care education, not medical advice. For scalp disease,
              sudden shedding, or chemical exposure concerns, see a dermatologist or qualified
              clinician.
            </p>
            <p className="mt-6 text-xs opacity-70">
              © {new Date().getFullYear()} Curlita. Built to celebrate textured hair with science-literate,
              porosity-aware guidance.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
