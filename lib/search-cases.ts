import { eq, inArray, max } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { legalCases, productCase, products } from "@/db/schema";

export type SearchHit = {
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

function parseAliases(raw: string): string[] {
  try {
    const v = JSON.parse(raw) as unknown;
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function productMatchesQuery(
  canonicalName: string,
  aliasesJson: string,
  q: string,
): boolean {
  const needle = q.toLowerCase();
  const names = [canonicalName, ...parseAliases(aliasesJson)].map((s) => s.toLowerCase());
  return names.some((n) => n.includes(needle));
}

export function searchCuratedCases(rawQuery: string): {
  hits: SearchHit[];
  ambiguous: boolean;
  databaseAsOf: string | null;
} {
  const q = rawQuery.trim();
  if (q.length < 2) {
    return { hits: [], ambiguous: false, databaseAsOf: null };
  }

  const db = getDb();
  const allProducts = db.select().from(products).all();
  const matched = allProducts.filter((p) => productMatchesQuery(p.canonicalName, p.aliases, q));

  const ambiguous = matched.length > 1;

  if (matched.length === 0) {
    const [row] = db.select({ max: max(legalCases.lastReviewed) }).from(legalCases).all();
    return { hits: [], ambiguous: false, databaseAsOf: row?.max ?? null };
  }

  const ids = matched.map((p) => p.id);
  const rows = db
    .select({
      productId: products.id,
      canonicalName: products.canonicalName,
      caseId: legalCases.id,
      title: legalCases.title,
      summary: legalCases.summary,
      jurisdiction: legalCases.jurisdiction,
      sourceUrl: legalCases.sourceUrl,
      lastReviewed: legalCases.lastReviewed,
      matchType: productCase.matchType,
    })
    .from(productCase)
    .innerJoin(products, eq(productCase.productId, products.id))
    .innerJoin(legalCases, eq(productCase.caseId, legalCases.id))
    .where(inArray(productCase.productId, ids))
    .all();

  const [asOfRow] = db.select({ max: max(legalCases.lastReviewed) }).from(legalCases).all();

  const hits: SearchHit[] = rows.map((r) => ({
    product: { id: r.productId, canonicalName: r.canonicalName },
    legalCase: {
      id: r.caseId,
      title: r.title,
      summary: r.summary,
      jurisdiction: r.jurisdiction,
      sourceUrl: r.sourceUrl,
      lastReviewed: r.lastReviewed,
    },
    matchType: r.matchType,
  }));

  return { hits, ambiguous, databaseAsOf: asOfRow?.max ?? null };
}
