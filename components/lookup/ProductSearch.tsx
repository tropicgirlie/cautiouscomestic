"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";

type SearchHit = {
  product: { id: number; canonicalName: string };
  legalCase: {
    id: number;
    title: string;
    summary: string;
    jurisdiction: string | null;
    sourceUrl: string;
    lastReviewed: string;
  };
  matchType: string;
};

type SearchJson =
  | { hits: SearchHit[]; ambiguous: boolean; databaseAsOf: string | null }
  | {
      error: string;
      hits: readonly [];
      ambiguous: boolean;
      databaseAsOf: string | null;
    };

export function ProductSearch() {
  const inputId = "product-lookup-q";
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SearchJson | null>(null);

  const runSearch = useCallback(async (q: string) => {
    const trimmed = q.trim();
    if (trimmed.length < 2) {
      setData(null);
      return;
    }
    setLoading(true);
    setData(null);
    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(trimmed)}`,
        { cache: "no-store" },
      );
      const json = (await res.json()) as SearchJson;
      setData(json);
    } catch {
      setData({
        error: "Network error. Check your connection and try again.",
        hits: [],
        ambiguous: false,
        databaseAsOf: null,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const onSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      void runSearch(query);
    },
    [query, runSearch],
  );

  const shortQuery = query.trim().length > 0 && query.trim().length < 2;

  const errorMessage = useMemo(() => {
    if (!data || !("error" in data)) return null;
    return data.error;
  }, [data]);

  const hits = data && "hits" in data ? data.hits : [];
  const ambiguous = data && "ambiguous" in data ? data.ambiguous : false;
  const databaseAsOf = data && "databaseAsOf" in data ? data.databaseAsOf : null;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-sm font-medium text-[var(--color-curl-ink)]"
          >
            Product or brand name
          </label>
          <input
            id={inputId}
            name="q"
            type="search"
            autoComplete="off"
            placeholder="e.g. LunaVeil retinol or GlowHarbor SPF"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-12 w-full rounded-xl border border-[var(--color-curl-line)] bg-white px-4 text-[var(--color-curl-ink)] shadow-sm placeholder:text-[var(--color-curl-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-curl-accent)]"
          />
          {shortQuery ? (
            <p className="mt-1.5 text-sm text-[var(--color-curl-muted)]" role="status">
              Enter at least 2 characters to search.
            </p>
          ) : null}
        </div>
        <button
          type="submit"
          disabled={loading || query.trim().length < 2}
          className="inline-flex h-12 min-w-[8.5rem] shrink-0 items-center justify-center rounded-xl bg-[var(--color-curl-ink)] px-5 text-sm font-semibold text-[var(--color-curl-cream)] transition hover:bg-[#2c2118] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-curl-ink)]"
        >
          {loading ? "Searching…" : "Search"}
        </button>
      </form>

      {loading ? (
        <p className="mt-8 text-sm text-[var(--color-curl-muted)]" role="status" aria-live="polite">
          Checking curated records…
        </p>
      ) : null}

      {errorMessage ? (
        <div
          className="mt-8 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
          role="alert"
        >
          {errorMessage}
        </div>
      ) : null}

      {!loading && data && !errorMessage && hits.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[var(--color-curl-line)] bg-white p-5 shadow-sm">
          <p className="font-medium text-[var(--color-curl-ink)]">No curated match</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-curl-body)]">
            We did not find this string in our small, manually maintained list. That does{" "}
            <strong className="font-semibold text-[var(--color-curl-ink)]">not</strong> mean the
            product has no legal history anywhere—only that it is not in our database yet.
          </p>
          {databaseAsOf ? (
            <p className="mt-3 text-xs text-[var(--color-curl-muted)]">
              Latest case review date in this database: {databaseAsOf}
            </p>
          ) : null}
        </div>
      ) : null}

      {ambiguous && hits.length > 0 ? (
        <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
          Multiple products matched your text. Review each card and confirm the exact product you
          mean.
        </p>
      ) : null}

      {hits.length > 0 ? (
        <ul className="mt-8 space-y-5" aria-label="Search results">
          {hits.map((h) => (
            <li key={`${h.product.id}-${h.legalCase.id}`}>
              <article className="rounded-2xl border border-[var(--color-curl-line)] bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-curl-muted)]">
                  Curated match · {h.matchType.replace(/_/g, " ")}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-curl-ink)]">
                  {h.product.canonicalName}
                </h3>
                <h4 className="mt-4 text-base font-semibold text-[var(--color-curl-ink)]">
                  {h.legalCase.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-curl-body)]">
                  {h.legalCase.summary}
                </p>
                <dl className="mt-4 grid gap-2 text-sm text-[var(--color-curl-body)]">
                  {h.legalCase.jurisdiction ? (
                    <div>
                      <dt className="inline font-medium text-[var(--color-curl-ink)]">
                        Jurisdiction:{" "}
                      </dt>
                      <dd className="inline">{h.legalCase.jurisdiction}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="inline font-medium text-[var(--color-curl-ink)]">Last reviewed: </dt>
                    <dd className="inline">{h.legalCase.lastReviewed}</dd>
                  </div>
                </dl>
                <p className="mt-4">
                  <a
                    href={h.legalCase.sourceUrl}
                    className="text-sm font-semibold text-[var(--color-curl-ink)] underline decoration-[var(--color-curl-line)] underline-offset-4 hover:decoration-[var(--color-curl-ink)]"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View linked source (opens new tab)
                  </a>
                </p>
              </article>
            </li>
          ))}
        </ul>
      ) : null}

      {databaseAsOf && hits.length > 0 ? (
        <p className="mt-6 text-xs text-[var(--color-curl-muted)]">
          Latest review date across this database snapshot: {databaseAsOf}
        </p>
      ) : null}
    </div>
  );
}
