import { createHash } from "crypto";

// A public, unmoderated-until-flagged text field is real surface area for
// abuse, so every visitor pin runs through this before it's stored. Not a
// complete profanity filter (no wordlist catches everything), just a floor:
// obvious slurs/spam get blocked automatically, and length caps keep the
// map from becoming a wall of text instead of a scatter of pins.
const BLOCKED_SUBSTRINGS = [
  "fuck",
  "shit",
  "bitch",
  "nigger",
  "nigga",
  "faggot",
  "cunt",
  "retard",
  "http://",
  "https://",
  "www.",
];

export function containsBlockedContent(...fields: (string | undefined)[]): boolean {
  const combined = fields.filter(Boolean).join(" ").toLowerCase();
  return BLOCKED_SUBSTRINGS.some((word) => combined.includes(word));
}

export const LIMITS = {
  name: 40,
  location: 60,
  message: 140,
} as const;

// IPs are hashed, never stored raw -- this is only ever compared against
// itself (has this IP posted in the last day?), never displayed or
// exported, so there's no reason to keep the real address around.
export function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

export function getRequestIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip") ?? "unknown";
}
