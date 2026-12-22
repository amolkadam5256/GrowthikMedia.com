import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const ADMIN_ROLES = ["ADMIN", "SUPER_ADMIN"];

/**
 * Secret that signs the admin session cookie.
 * There is deliberately no fallback: a default value in the source would let
 * anyone forge an admin session if the environment variable went missing.
 */
export function getJwtSecret(): Uint8Array {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error("NEXTAUTH_SECRET is not set");
  return new TextEncoder().encode(secret);
}

/** True when the request carries a valid admin session cookie. */
export async function isAdmin(): Promise<boolean> {
  const token = (await cookies()).get("authToken")?.value;
  if (!token) return false;

  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return ADMIN_ROLES.includes(String(payload.role));
  } catch {
    return false;
  }
}

/**
 * Guard for admin-only route handlers. Returns a 401 response to send back,
 * or null when the caller is a signed-in admin.
 */
export async function requireAdmin(): Promise<NextResponse | null> {
  if (await isAdmin()) return null;
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
