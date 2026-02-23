import { NextRequest, NextResponse } from "next/server";
import { setTemplateActive } from "@/lib/messaging/templates-service";
import type {
  ToggleTemplateActiveRequest,
  ToggleTemplateActiveResponse,
} from "@/types/api/templates";



export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = (await req.json()) as ToggleTemplateActiveRequest;
  if (typeof body.isActive !== "boolean") {
    const r: ToggleTemplateActiveResponse = {
      success: false,
      error: "isActive must be boolean",
    };
    return NextResponse.json(r, { status: 400 });
  }
  await setTemplateActive(id, body.isActive);
  const r: ToggleTemplateActiveResponse = { success: true };
  return NextResponse.json(r);
};
