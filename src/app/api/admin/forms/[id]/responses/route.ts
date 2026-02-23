import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getFormResponsesByFormId } from "@/lib/form-responses-shared";

const responseSchema = z.object({
  rawJson: z.any().optional(),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  const responses = await getFormResponsesByFormId(id);
  return NextResponse.json(responses);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  const parsed = responseSchema.safeParse(await req.json());

  if (!parsed.success) {
    // Use ZodError's flatten() for compatibility across Zod versions
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { rawJson } = parsed.data;

  const created = await prisma.formResponse.create({
    data: {
      formId: id,
      rawJson,
    },
  });

  return NextResponse.json({
    id: created.id,
    formId: created.formId,
    createdAt: created.createdAt.toISOString(),
    rawJson: created.rawJson,
  });
}
