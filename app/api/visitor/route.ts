import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { headers } from "next/headers";

export async function POST(req: Request) {
  try {
    // These columns hold 191 characters; ad click links are often longer.
    const clip = (value: unknown) => (typeof value === "string" ? value.slice(0, 191) : null);
    const body = await req.json();
    const path = clip(body?.path);
    const referrer = clip(body?.referrer);
    if (!path?.startsWith("/")) {
      return NextResponse.json({ error: "Invalid path" }, { status: 400 });
    }

    const headersList = await headers();
    
    // Get basic info
    const userAgent = clip(headersList.get("user-agent"));
    const forwardedFor = headersList.get("x-forwarded-for");
    // Store a masked IP only (last part removed).
    const ip = forwardedFor
      ? forwardedFor.split(",")[0].trim().replace(/[.:][^.:]*$/, ".x")
      : "unknown";

    await db.visitor.create({
      data: {
        path,
        referrer,
        userAgent,
        ip,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Visitor log error:", error);
    return NextResponse.json({ error: "Failed to log visitor" }, { status: 500 });
  }
}
