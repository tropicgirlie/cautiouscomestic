import { integer, sqliteTable, text, primaryKey } from "drizzle-orm/sqlite-core";

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  canonicalName: text("canonical_name").notNull(),
  /** JSON array of alternate strings, e.g. `["Brand SPF 50","Brand sunscreen"]` */
  aliases: text("aliases").notNull().default("[]"),
});

export const legalCases = sqliteTable("cases", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  jurisdiction: text("jurisdiction"),
  sourceUrl: text("source_url").notNull(),
  lastReviewed: text("last_reviewed").notNull(),
});

export const productCase = sqliteTable(
  "product_case",
  {
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    caseId: integer("case_id")
      .notNull()
      .references(() => legalCases.id, { onDelete: "cascade" }),
    matchType: text("match_type").notNull(),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.productId, t.caseId] }),
  }),
);

export type Product = typeof products.$inferSelect;
export type LegalCase = typeof legalCases.$inferSelect;
export type ProductCaseRow = typeof productCase.$inferSelect;
