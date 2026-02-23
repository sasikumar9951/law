import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// Local union type for FormType (matches schema.prisma)
type FormType = "LAWYER_REGISTRATION" | "CONTACT_FORM" | "SERVICE_FORM";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ type: string }> },
) {
  const { type } = await context.params;


  // 🔥 Convert string to allowed values safely
  const allowedFormTypes: FormType[] = [
    "LAWYER_REGISTRATION",
    "CONTACT_FORM",
    "SERVICE_FORM",
  ];
  if (!allowedFormTypes.includes(type as FormType)) {
    return NextResponse.json({ error: "Invalid form type" }, { status: 400 });
  }

  const form = await prisma.form.findFirst({
    where: {
      type: type as FormType,
    },
  });

  if (!form) {
    return NextResponse.json(
      { error: "Form not found for this type" },
      { status: 404 },
    );
  }

  return NextResponse.json(form);
}
