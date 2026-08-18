import { NextResponse } from "next/server";
import { z } from "zod";
import { pool } from "@/lib/db";
import { containsBlockedContent, getRequestIp, hashIp, LIMITS } from "@/lib/moderation";

const pinSchema = z.object({
  name: z.string().trim().min(1).max(LIMITS.name),
  location: z.string().trim().min(1).max(LIMITS.location),
  message: z.string().trim().max(LIMITS.message).optional(),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  // Honeypot -- a real visitor never sees or fills this field (hidden via
  // CSS in the form), so anything in it means a bot filled every input it
  // could find.
  website: z.string().max(0).optional(),
});

export async function GET() {
  const { rows } = await pool.query(
    `select id, name, location, message, lat, lng, created_at
     from visitor_pins
     order by created_at desc
     limit 500`
  );
  return NextResponse.json({ pins: rows });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = pinSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const { name, location, message, lat, lng, website } = parsed.data;

  // Honeypot tripped -- pretend success so the bot doesn't learn to leave
  // this field alone next time, but never write anything to the database.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  if (containsBlockedContent(name, location, message)) {
    return NextResponse.json({ error: "That couldn't be posted, try different wording." }, { status: 400 });
  }

  const ip = getRequestIp(request.headers);
  const ipHash = hashIp(ip);

  const { rows: recent } = await pool.query(
    `select id from visitor_pins
     where ip_hash = $1 and created_at > now() - interval '1 day'
     limit 1`,
    [ipHash]
  );
  if (recent.length > 0) {
    return NextResponse.json({ error: "You've already left a pin today, come back tomorrow." }, { status: 429 });
  }

  const { rows } = await pool.query(
    `insert into visitor_pins (name, location, message, lat, lng, ip_hash)
     values ($1, $2, $3, $4, $5, $6)
     returning id, name, location, message, lat, lng, created_at, edit_token`,
    [name, location, message ?? null, lat, lng, ipHash]
  );

  // edit_token only ever leaves the server in this one response -- GET
  // never selects it, so there's no way for anyone but the creator (whose
  // browser just received it) to learn it.
  const { edit_token, ...pin } = rows[0];
  return NextResponse.json({ pin, editToken: edit_token }, { status: 201 });
}
