import { NextResponse } from "next/server";
import { syncBlogPosts } from "@/lib/blog/sync";
import { requireAdmin } from "@/lib/admin-auth";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;

  await syncBlogPosts();
  return NextResponse.json({ message: "Synced" });
}
