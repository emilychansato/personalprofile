import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifyUnlockToken } from "@/lib/unlock-cookie";

export const config = {
  matcher: ["/worlds/:path*", "/moments/:path*"],
};

export async function proxy(request: NextRequest) {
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
