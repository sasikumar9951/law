import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { mapCaseResponse } from "@/lib/case-mappers";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { isAutoNotificationOn } = body;

    if (typeof isAutoNotificationOn !== "boolean") {
      return NextResponse.json(
        { success: false, message: "isAutoNotificationOn must be a boolean" },
        { status: 400 },
      );
    }

    const updatedCase = await prisma.case.update({
      where: { id },
      data: { isAutoNotificationOn },
      include: {
        service: {
          include: {
            category: true,
          },
        },
        lawyer: true,
        formResponse: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: mapCaseResponse(updatedCase),
      message: "Auto-notification setting updated successfully",
    });
  } catch (error) {
    console.error("Error updating auto-notification setting:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update auto-notification setting" },
      { status: 500 },
    );
  }
}
