import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";

const typeEnum = z.enum([
  "LAWYER_REGISTRATION",
  "CONTACT_FORM",
  "SERVICE_FORM",
]);

/* =========================
   GET FORM BY TYPE
========================= */
export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ type: string }> },
) {
  const { type } = await context.params;

  const parsedType = typeEnum.safeParse(type.toUpperCase());

  if (!parsedType.success) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }

  const form = await prisma.form.findFirst({
    where: { type: parsedType.data },
  });

  if (!form) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({
    id: form.id,
    name: form.name,
    type: form.type,
  });
}

/* =========================
   UPDATE FORM TYPE
========================= */
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ type: string }> },
) {
  const { type } = await context.params;

  const parsedType = typeEnum.safeParse(type.toUpperCase());

  if (!parsedType.success) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }

  const body = z
    .object({ formId: z.string().cuid() })
    .safeParse(await req.json());

  if (!body.success) {
    return NextResponse.json({ error: body.error.flatten() }, { status: 400 });
  }

  // Enforce uniqueness for CONTACT_FORM and LAWYER_REGISTRATION
  if (parsedType.data !== "SERVICE_FORM") {
    const existing = await prisma.form.findFirst({
      where: { type: parsedType.data },
    });

    if (existing && existing.id !== body.data.formId) {
      return NextResponse.json(
        { error: `A form of type ${parsedType.data} already exists.` },
        { status: 400 },
      );
    }
  }

  const updated = await prisma.form.update({
    where: { id: body.data.formId },
    data: { type: parsedType.data },
  });

  return NextResponse.json({
    id: updated.id,
    type: updated.type,
  });
}
