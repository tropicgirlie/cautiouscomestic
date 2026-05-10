import Link from "next/link";
import { ProductSearch } from "@/components/lookup/ProductSearch";

export default function Home() {
  return (
    <main id="main" className="flex flex-1 flex-col">
      <section
        className="border-b border-[var(--color-curl-line)] bg-[var(--color-curl-panel)] px-4 py-14 md:py-20"
        aria-labelledby="lookup-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-curl-muted)]">
            Curated MVP · not legal advice
          </p>
          <h1
            id="lookup-heading"
            className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2rem,6vw,3.25rem)] font-semibold tracking-tight text-[var(--color-curl-ink)]"
          >
            Check a beauty product against our lawsuit list
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-[var(--color-curl-body)] leading-relaxed">
            Type a product or brand string. We search a <strong className="font-semibold text-[var(--color-curl-ink)]">small, manually curated</strong> database of illustrative and example rows—not every court in the world.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <ProductSearch />
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-[var(--color-curl-line)] bg-white/80 px-4 py-4 text-left text-sm leading-relaxed text-[var(--color-curl-body)] shadow-sm md:px-6">
          <p className="font-semibold text-[var(--color-curl-ink)]">Important limitations</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>This tool does not provide legal advice and is not a substitute for an attorney.</li>
            <li>
              A &quot;no match&quot; result only means your text is not in our curated list—it is{" "}
              <strong className="font-semibold text-[var(--color-curl-ink)]">not</strong> a clean
              bill of health for the product.
            </li>
            <li>Demo rows use fictional brands and example.com links for engineering tests.</li>
          </ul>
        </div>
      </section>

      <section className="px-4 py-12" aria-labelledby="method-heading">
        <div className="mx-auto max-w-3xl text-pretty">
          <h2
            id="method-heading"
            className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--color-curl-ink)]"
          >
            Methodology (v1)
          </h2>
          <p className="mt-3 text-[var(--color-curl-body)] leading-relaxed">
            Records are keyed by canonical product names and optional aliases (for spelling variants
            and retailer titles). Each row links to a primary source URL and a &quot;last
            reviewed&quot; date maintained by your team when you replace the demo seed data.
          </p>
          <p className="mt-6 text-sm text-[var(--color-curl-muted)]">
            Looking for porosity education and the original Curlita story?{" "}
            <Link
              href="/hair"
              className="font-medium text-[var(--color-curl-ink)] underline decoration-[var(--color-curl-line)] underline-offset-4 hover:decoration-[var(--color-curl-ink)]"
            >
              Visit the hair hub
            </Link>{" "}
            or the{" "}
            <Link
              href="/universe"
              className="font-medium text-[var(--color-curl-ink)] underline decoration-[var(--color-curl-line)] underline-offset-4 hover:decoration-[var(--color-curl-ink)]"
            >
              universe explorer
            </Link>
            .
          </p>
        </div>
      </section>

      <footer className="mt-auto border-t border-[var(--color-curl-line)] bg-[var(--color-curl-ink)] px-4 py-8 text-sm text-[#e7ddd2]">
        <div className="mx-auto max-w-3xl text-pretty">
          <p className="font-medium text-white">Educational / informational only</p>
          <p className="mt-2 opacity-90">
            Curated cosmetic litigation lookup is separate from medical or trichology advice. For
            product reactions or health concerns, contact a clinician or legal professional.
          </p>
          <p className="mt-6 text-xs opacity-70">
            © {new Date().getFullYear()} Curlita. Built as a transparency-minded MVP with explicit
            coverage limits.
          </p>
        </div>
      </footer>
    </main>
  );
}
