import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const CACHE_MS = 30_000;
let last: { at: number; up: boolean } | null = null;

/**
 * Uptime check: 200 when the database answers, 503 when it does not.
 * Public, so it reports only up or down. The reason is in the server log.
 */
export async function GET() {
  if (!last || Date.now() - last.at > CACHE_MS) {
    let up = false;
    try {
      await db.$queryRaw`SELECT 1`;
      up = true;
    } catch (error) {
      console.error("[Health] Database check failed:", error instanceof Error ? error.message : error);
    }
    last = { at: Date.now(), up };
  }

  return NextResponse.json(
    { status: last.up ? "ok" : "degraded", database: last.up ? "up" : "down" },
    { status: last.up ? 200 : 503 },
  );
}
