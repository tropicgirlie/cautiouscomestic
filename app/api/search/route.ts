import { NextRequest, NextResponse } from "next/server";
import { searchCuratedCases } from "@/lib/search-cases";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  try {
    const { hits, ambiguous, databaseAsOf } = searchCuratedCases(q);
    return NextResponse.json({ hits, ambiguous, databaseAsOf });
  } catch {
    return NextResponse.json(
      {
        error:
          "The curated database could not be read. Run `npm run db:seed` locally or ensure `data/curated.db` exists on the server.",
        hits: [] as const,
        ambiguous: false,
        databaseAsOf: null as string | null,
      },
      { status: 503 },
    );
  }
}
