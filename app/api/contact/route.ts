import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

// Same in-memory soft rate limit as /api/unlock -- this endpoint had none
// at all, meaning it could be hit as fast as a script could fire requests,
// each one costing a real Resend send and/or a Telegram API call. Not
// meant to stop a determined attacker (resets on redeploy, per-instance),
// just to stop casual spam/abuse from running up usage or flooding the
// inbox this pings.
const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 5;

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

// name/email/subject are optional -- the Contact section's casual "shoot me
// a text" composer only collects a message (Ref: Combo brainstorm), while
// its "prefer email?" fallback still sends all four. message is the only
// thing either path always has.
const contactSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
  subject: z.string().min(1).max(150).optional(),
  message: z.string().min(1).max(2000),
  // Which composer sent this -- the casual bubble or the formal fallback.
  // Every submission still goes out on both delivery channels (email +
  // Telegram) regardless of source; this is purely a label so an incoming
  // notification says which one was used, since otherwise there's no way
  // to tell them apart on the receiving end.
  source: z.enum(["text", "email"]).optional(),
});

// Each channel is optional and independent -- if its env vars aren't set,
// that channel is just skipped rather than failing the whole request. Lets
// the contact section work (validating + acknowledging) before either
// provider is actually configured, same as before this was wired up.
async function sendEmail(data: z.infer<typeof contactSchema>) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_EMAIL_FROM;
  const to = process.env.CONTACT_EMAIL_TO;
  if (!apiKey || !from || !to) return { attempted: false };

  const resend = new Resend(apiKey);
  const tag = data.source === "text" ? "[Text composer]" : "[Email form]";
  const subjectLine = `${tag} ${data.subject || "New message from your site"}`;
  // The casual composer can supply a name with no email (its optional
  // "who's this?" field); the formal fallback always has both. Handle all
  // three shapes instead of only the name+email pair.
  const senderLine =
    data.name && data.email
      ? `${data.name} <${data.email}>`
      : data.name
        ? `${data.name} (via text composer, no email given)`
        : "Anonymous (via text composer)";

  await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: subjectLine,
    text: `From: ${senderLine}\n\n${data.message}`,
  });
  return { attempted: true };
}

// Telegram instead of a paid SMS provider -- a bot message to her own chat
// pings her phone the same way a text would, at zero cost. Just a plain
// fetch to Telegram's Bot API, no SDK needed.
async function sendTelegram(data: z.infer<typeof contactSchema>) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return { attempted: false };

  // Was only ever including the name (if present) and the message --
  // the formal fallback's email and subject fields never made it into the
  // Telegram ping at all, so a message sent through that form looked
  // identical to one sent through the casual composer.
  const tag = data.source === "text" ? "💬 Text composer" : "✉️ Email form";
  const detailLines = [
    data.name ? `From: ${data.name}` : null,
    data.email ? `Email: ${data.email}` : null,
    data.subject ? `Subject: ${data.subject}` : null,
  ].filter(Boolean);
  const details = detailLines.length ? `${detailLines.join("\n")}\n\n` : "";
  const text = `${tag}\n\n${details}${data.message}`;

  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  if (!res.ok) throw new Error(`Telegram API responded ${res.status}`);
  return { attempted: true };
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages. Try again in a minute." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
  }

  // Run both channels in parallel and don't let one failing block the other
  // -- if Resend is down but Telegram works (or vice versa), the message
  // still gets through on whichever channel succeeded.
  const [emailResult, telegramResult] = await Promise.allSettled([sendEmail(result.data), sendTelegram(result.data)]);

  const emailOk = emailResult.status === "fulfilled";
  const telegramOk = telegramResult.status === "fulfilled";
  if (emailResult.status === "rejected") console.error("Contact email send failed:", emailResult.reason);
  if (telegramResult.status === "rejected") console.error("Contact Telegram send failed:", telegramResult.reason);

  return NextResponse.json({ success: true, delivered: { email: emailOk, telegram: telegramOk } });
}
