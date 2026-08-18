import { NextResponse } from "next/server";
import { z } from "zod";
import { pool } from "@/lib/db";

const deleteSchema = z.object({ editToken: z.string().uuid() });

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Missing edit token." }, { status: 400 });
  }

  const { rows } = await pool.query(
    `delete from visitor_pins where id = $1 and edit_token = $2 returning id`,
    [id, parsed.data.editToken]
  );

  if (rows.length === 0) {
    return NextResponse.json({ error: "Pin not found, or you don't have permission to delete it." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
