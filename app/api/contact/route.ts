import { NextResponse } from "next/server";
import { z } from "zod";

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

export async function POST(request: Request) {
  const body = await request.json();
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
  }

  // No email provider is configured yet — wire one in here (Resend, SendGrid, etc.)
  // to actually deliver messages. For now this just validates and acknowledges.
  return NextResponse.json({ success: true });
}
