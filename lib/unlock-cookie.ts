// Signs and verifies the archive-unlock cookie with Web Crypto (crypto.subtle),
// not node:crypto — this runs in both the Edge middleware and the API route,
// and only Web Crypto is available in both runtimes.

export const COOKIE_NAME = "unlock_token";

// The cookie itself is set with no Max-Age (a true session cookie — the
// browser clears it when it fully closes, so the code is asked for again
// on every new visit). This is a safety-net cap on the signed token itself,
// in case a session cookie somehow survives longer than expected.
export const TOKEN_MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function createUnlockToken(secret: string): Promise<string> {
  const expiry = Math.floor(Date.now() / 1000) + TOKEN_MAX_AGE_SECONDS;
  const payload = toBase64Url(new TextEncoder().encode(String(expiry)));
  const key = await getHmacKey(secret);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return `${payload}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifyUnlockToken(token: string | undefined, secret: string): Promise<boolean> {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  const key = await getHmacKey(secret);
  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    fromBase64Url(signature),
    new TextEncoder().encode(payload)
  );
  if (!valid) return false;

  const expiry = Number(new TextDecoder().decode(fromBase64Url(payload)));
  return Number.isFinite(expiry) && Date.now() / 1000 < expiry;
}
