import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import twilio from "twilio";

// name/email/subject are optional -- the Contact section's casual "shoot me
// a text" composer only collects a message (Ref: Combo brainstorm), while
// its "prefer email?" fallback still sends all four. message is the only
// thing either path always has.
const contactSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
  subject: z.string().min(1).max(150).optional(),
  message: z.string().min(1).max(2000),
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
  const subjectLine = data.subject || "New message from your site";
  const senderLine = data.name && data.email ? `${data.name} <${data.email}>` : "Anonymous (via text composer)";

  await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: subjectLine,
    text: `From: ${senderLine}\n\n${data.message}`,
  });
  return { attempted: true };
}

async function sendText(data: z.infer<typeof contactSchema>) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_FROM_NUMBER;
  const toNumber = process.env.TWILIO_TO_NUMBER;
  if (!sid || !authToken || !fromNumber || !toNumber) return { attempted: false };

  const client = twilio(sid, authToken);
  const senderLine = data.name ? ` from ${data.name}` : "";
  // SMS bodies are short by convention -- truncate rather than let a long
  // message split into several billed segments unexpectedly.
  const body = `New site message${senderLine}: ${data.message}`.slice(0, 300);

  await client.messages.create({ body, from: fromNumber, to: toNumber });
  return { attempted: true };
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
  }

  // Run both channels in parallel and don't let one failing block the other
  // -- if Resend is down but Twilio works (or vice versa), the message
  // still gets through on whichever channel succeeded.
  const [emailResult, textResult] = await Promise.allSettled([sendEmail(result.data), sendText(result.data)]);

  const emailOk = emailResult.status === "fulfilled";
  const textOk = textResult.status === "fulfilled";
  if (emailResult.status === "rejected") console.error("Contact email send failed:", emailResult.reason);
  if (textResult.status === "rejected") console.error("Contact text send failed:", textResult.reason);

  return NextResponse.json({ success: true, delivered: { email: emailOk, text: textOk } });
}
