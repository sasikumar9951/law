
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { mapCaseResponse } from "@/lib/case-mappers";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    const { id } = await context.params;

    const caseData = await prisma.case.findUnique({
      where: { id },
      include: {
        service: {
          include: {
            category: true,
          },
        },
        lawyer: true,
        formResponse: true,
        meetings: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!caseData) {
      return NextResponse.json(
        { success: false, message: "Case not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: mapCaseResponse(caseData),
    });
  } catch (error) {
    console.error("Error fetching case:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch case" },
      { status: 500 }
    );
  }
}
export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { status, lawyerId, isActive, isAutoNotificationOn } = body;

    const updateData: any = {};

    if (status !== undefined) updateData.status = status;
    if (lawyerId !== undefined) updateData.lawyerId = lawyerId;
    if (isActive !== undefined) updateData.isActive = isActive;
    if (isAutoNotificationOn !== undefined)
      updateData.isAutoNotificationOn = isAutoNotificationOn;

    const updatedCase = await prisma.case.update({
      where: { id },
      data: updateData,
      include: {
        service: {
          include: {
            category: true,
          },
        },
        lawyer: true,
        formResponse: true,
        meetings: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: mapCaseResponse(updatedCase),
      message: "Case updated successfully",
    });
  } catch (error) {
    console.error("Error updating case:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update case" },
      { status: 500 }
    );
  }
}
