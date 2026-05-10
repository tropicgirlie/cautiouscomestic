import { existsSync, mkdirSync, unlinkSync } from "fs";
import path from "path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import * as schema from "../db/schema";
import { legalCases, productCase, products } from "../db/schema";

const dataDir = path.join(process.cwd(), "data");
mkdirSync(dataDir, { recursive: true });
const dbPath = path.join(dataDir, "curated.db");

if (existsSync(dbPath)) {
  unlinkSync(dbPath);
}

const sqlite = new Database(dbPath);
sqlite.pragma("journal_mode = WAL");
const db = drizzle(sqlite, { schema });

migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });

/** Fictional demo rows for local MVP — replace with your own curated research. */
const demoCases = [
  {
    title: "Demo class action: LunaVeil labeling (illustrative)",
    summary:
      "Illustrative database row only. A hypothetical complaint alleging misleading “clean clinical” claims for a retinol night cream. Not a real docket entry.",
    jurisdiction: "United States (example)",
    sourceUrl: "https://example.com/illustrative-source-lunaveil",
    lastReviewed: "2026-05-01",
  },
  {
    title: "Demo regulatory follow-up: GlowHarbor SPF line (illustrative)",
    summary:
      "Illustrative database row only. Hypothetical follow-up concerning SPF testing documentation for a glow-booster sunscreen SKU. Not a real agency action.",
    jurisdiction: "United States (example)",
    sourceUrl: "https://example.com/illustrative-source-glowharbor",
    lastReviewed: "2026-04-18",
  },
  {
    title: "Demo consumer petition cluster: SilkRoot dry shampoo (illustrative)",
    summary:
      "Illustrative database row only. Hypothetical cluster of consumer petitions about aerosol propellants and fragrance disclosure. Not verified litigation.",
    jurisdiction: "Multi-region (example)",
    sourceUrl: "https://example.com/illustrative-source-silkroot",
    lastReviewed: "2026-03-22",
  },
] as const;

const insertedCases = db
  .insert(legalCases)
  .values([...demoCases])
  .returning({ id: legalCases.id })
  .all();

const demoProducts = [
  {
    canonicalName: "LunaVeil Overnight Retinol Cream",
    aliases: JSON.stringify(["LunaVeil retinol cream", "LunaVeil night repair"]),
  },
  {
    canonicalName: "GlowHarbor SPF 50 Glow Drops",
    aliases: JSON.stringify(["GlowHarbor sunscreen drops", "Glow Harbor SPF 50"]),
  },
  {
    canonicalName: "SilkRoot Volumizing Dry Shampoo",
    aliases: JSON.stringify(["SilkRoot dry shampoo", "Silk Root aerosol"]),
  },
] as const;

const insertedProducts = db
  .insert(products)
  .values([...demoProducts])
  .returning({ id: products.id })
  .all();

const [c1, c2, c3] = insertedCases.map((r) => r.id);
const [p1, p2, p3] = insertedProducts.map((r) => r.id);

db.insert(productCase)
  .values([
    { productId: p1, caseId: c1, matchType: "product_specific" },
    { productId: p2, caseId: c2, matchType: "product_specific" },
    { productId: p3, caseId: c3, matchType: "brand_wide" },
  ])
  .run();

sqlite.close();
console.log("Seeded", dbPath);
