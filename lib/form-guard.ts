import type { NextRequest } from "next/server";

/**
 * Basic abuse protection for public write endpoints.
 * Counters live in memory, so on serverless hosting each instance counts on its
 * own. This stops simple bots and bursts; it does not replace a firewall rule.
 */
const MINUTE = 60_000;

type Rule = { test: RegExp; name: string; limit: number; windowMs: number };

const RULES: Rule[] = [
  { name: "auth", test: /^\/api\/auth\/(login|verify-otp)$/, limit: 10, windowMs: 15 * MINUTE },
  {
    name: "form",
    test: /^\/api\/(send-email|contact|audit-request|subscribe|leads\/save|chat\/lead)$/,
    limit: 8,
    windowMs: 10 * MINUTE,
  },
  { name: "lookup", test: /^\/api\/leads\/check$/, limit: 10, windowMs: 10 * MINUTE },
  { name: "chat", test: /^\/api\/chat$/, limit: 40, windowMs: 10 * MINUTE },
  { name: "comment", test: /^\/api\/blog\/([^/]+\/comments|comment\/.+)$/, limit: 20, windowMs: 10 * MINUTE },
];

const hits = new Map<string, { count: number; resetAt: number }>();

function isSameSite(request: NextRequest) {
  const origin = request.headers.get("origin");
  // Browsers always send Origin on these methods; most form bots do not.
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** Returns an HTTP status and message when the request must be refused. */
export function checkFormAbuse(request: NextRequest) {
  if (["GET", "HEAD", "OPTIONS"].includes(request.method)) return null;

  const path = request.nextUrl.pathname.replace(/\/+$/, "");
  const rule = RULES.find((item) => item.test.test(path));
  if (!rule) return null;

  if (!isSameSite(request)) return { status: 403, error: "Request not allowed.", retryAfter: 0 };

  const now = Date.now();
  if (hits.size > 5000) {
    for (const [key, value] of hits) if (value.resetAt <= now) hits.delete(key);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const key = `${rule.name}:${ip}`;
  const entry = hits.get(key);

  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + rule.windowMs });
    return null;
  }

  entry.count += 1;
  if (entry.count <= rule.limit) return null;

  return {
    status: 429,
    error: "Too many requests. Please try again in a few minutes.",
    retryAfter: Math.ceil((entry.resetAt - now) / 1000),
  };
}

const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;

/** Returns an error message for an invalid lead, or null when it is acceptable. */
export function validateLead(data: unknown, { nameRequired = true } = {}): string | null {
  if (!data || typeof data !== "object" || Array.isArray(data)) return "Invalid request.";
  const { name, email } = data as Record<string, unknown>;

  if (typeof email !== "string" || email.length > 254 || !EMAIL.test(email)) {
    return "Please enter a valid email address.";
  }
  if (nameRequired && (typeof name !== "string" || !name.trim())) return "Name is required.";
  if (name != null && (typeof name !== "string" || name.length > 100 || /https?:|[\r\n<>]/i.test(name))) {
    return "Please enter a valid name.";
  }
  if (JSON.stringify(data).length > 10_000) return "Message is too long.";
  return null;
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
