import type { FormType } from "@/generated/prisma";
import prisma from "@/lib/prisma";

/**
 * Shared logic for fetching form responses by formId or by type.
 * Handles ordering and formatting for API responses.
 */
export async function getFormResponsesByFormId(formId: string) {
  const responses = await prisma.formResponse.findMany({
    where: { formId },
    orderBy: { createdAt: "desc" },
  });
  return responses.map((r) => ({
    id: r.id,
    formId: r.formId,
    createdAt: r.createdAt.toISOString(),
    rawJson: r.rawJson as unknown,
  }));
}

export async function getFormResponsesByType(type: string) {
  // Normalize type
  const upper = type.toUpperCase();
  let norm: FormType | null = null;
  if (upper === "CONTACT" || upper === "CONTACT_FORM") norm = "CONTACT_FORM";
  else if (upper === "LAWYER_REGISTRATION" || upper === "REGISTRATION") norm = "LAWYER_REGISTRATION";
  else if (upper === "SERVICE" || upper === "SERVICE_FORM") norm = "SERVICE_FORM";
  if (!norm) return null;
  const form = await prisma.form.findFirst({ where: { type: norm } });
  if (!form) return null;
  return getFormResponsesByFormId(form.id);
}
