import path from "path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "@/db/schema";

let singleton: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  if (singleton) return singleton;
  const dbPath =
    process.env.CURATED_DB_PATH ?? path.join(process.cwd(), "data", "curated.db");
  const sqlite = new Database(dbPath, { fileMustExist: true, readonly: true });
  sqlite.pragma("journal_mode = WAL");
  singleton = drizzle(sqlite, { schema });
  return singleton;
}
