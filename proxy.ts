import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifyUnlockToken } from "@/lib/unlock-cookie";

// Only Speaking and Karate stay behind the passcode -- Work, Creating, and
// Moments are meant to be publicly viewable. This used to match all of
// /worlds/:path*, gating every world; narrowed to just these two paths
// (each already excludes its own static assets below).
export const config = {
  matcher: ["/worlds/speaking/:path*", "/worlds/karate/:path*"],
};

export async function proxy(request: NextRequest) {
  // The matcher above covers /worlds/speaking and /worlds/karate, but
  // public/ assets are served at those same paths too (e.g. a homepage
  // preview photo meant to stay visible without unlocking). Only gate
  // actual page requests -- anything with a file extension is a static
  // asset and must pass through untouched.
  if (/\.[^/]+$/.test(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  const secret = process.env.UNLOCK_COOKIE_SECRET;
  const valid = secret ? await verifyUnlockToken(token, secret) : false;

  if (valid) return NextResponse.next();

  const redirectTarget = request.nextUrl.pathname;
  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  url.searchParams.set("locked", "1");
  url.searchParams.set("redirect", redirectTarget);
  return NextResponse.redirect(url);
}
