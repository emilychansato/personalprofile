import { NextResponse } from "next/server";
import { z } from "zod";
import { COOKIE_NAME, createUnlockToken } from "@/lib/unlock-cookie";

const unlockSchema = z.object({ code: z.string().min(1).max(200) });

// In-memory soft rate limit — a deterrent against casual brute-forcing, not a
// durable one (resets on redeploy/restart). No KV/Redis in this project, and
// the shared passcode isn't a per-account credential worth more infra for.
const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}

async function timingSafeEqual(a: string, b: string): Promise<boolean> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("compare"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const [macA, macB] = await Promise.all([
    crypto.subtle.sign("HMAC", key, new TextEncoder().encode(a)),
    crypto.subtle.sign("HMAC", key, new TextEncoder().encode(b)),
  ]);
  const bytesA = new Uint8Array(macA);
  const bytesB = new Uint8Array(macB);
  if (bytesA.length !== bytesB.length) return false;
  let diff = 0;
  for (let i = 0; i < bytesA.length; i++) diff |= bytesA[i] ^ bytesB[i];
  return diff === 0 && a.length === b.length;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many attempts. Try again in a minute." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const result = unlockSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const expected = process.env.SITE_UNLOCK_CODE;
  const secret = process.env.UNLOCK_COOKIE_SECRET;
  if (!expected || !secret) {
    return NextResponse.json({ error: "Server not configured" }, { status: 500 });
  }

  const matches = await timingSafeEqual(result.data.code.trim().toLowerCase(), expected.trim().toLowerCase());
  if (!matches) {
    return NextResponse.json({ error: "Incorrect code" }, { status: 401 });
  }

  const token = await createUnlockToken(secret);
  const response = NextResponse.json({ success: true });
  // No maxAge/expires — a session cookie. The browser clears it when it
  // fully closes, so the code is asked for again on every new visit.
  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  // `path` must match the original cookie's path ("/", set in POST above) —
  // otherwise the browser treats this as a different cookie and the real
  // one is never actually cleared.
  response.cookies.delete({ name: COOKIE_NAME, path: "/" });
  return response;
}
