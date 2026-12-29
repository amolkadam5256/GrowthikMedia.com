import { NextResponse } from "next/server";
import { google } from "googleapis";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-auth";

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URL || process.env.GOOGLE_REDIRECT_URI // http://localhost:3000/api/google/callback for dev
);

// The callback reads the account email, which needs its own scope.
const SCOPES = [
  "https://www.googleapis.com/auth/business.manage",
  "https://www.googleapis.com/auth/userinfo.email",
];

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;

  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
    prompt: "consent", // Forces a new refresh token
  });

  return NextResponse.redirect(url);
}
