import { NextRequest, NextResponse } from "next/server";
import { db as prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const { identifier } = await request.json();

    if (typeof identifier !== "string" || !identifier.trim()) {
      return NextResponse.json(
        { error: "Missing identifier" },
        { status: 400 },
      );
    }

    // Search for a lead with this email OR phone in the inquiries table
    const existingInquiry = await prisma.inquiry.findFirst({
      where: {
        OR: [
          { email: { equals: identifier.trim(), mode: "insensitive" } },
          { phone: identifier.trim() },
        ],
      },
    });

    // Public endpoint: never return who the lead is, only that one exists.
    return NextResponse.json({ exists: !!existingInquiry });
  } catch (error) {
    console.error("Check lead error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
